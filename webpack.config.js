const defaultConfig = require('@wordpress/scripts/config/webpack.config');
const ESLintPlugin = require('eslint-webpack-plugin');
const path = require('path');

const plugins = defaultConfig.plugins.filter(p => {
	if (Object.values(p).length === 2 && Object.values(p)?.[1]['filename'] && Object.values(p)?.[1]['filename'] === '[name]-rtl.css') {
		return false;
	}
	return true;
});

// wordpress.org: the free plugin must not load fonts from a remote server on its
// own. The shared bpl-tools dashboard stylesheet imports Lato/Roboto from Google
// Fonts; drop that @import from our built CSS so the dashboard uses system fonts.
class StripRemoteFontImports {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		compiler.hooks.thisCompilation.tap('StripRemoteFontImports', (compilation) => {
			compilation.hooks.processAssets.tap({ name: 'StripRemoteFontImports', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1 }, (assets) => {
				for (const name of Object.keys(assets)) {
					if (!name.endsWith('.css')) {
						continue;
					}
					const css = assets[name].source().toString();
					const stripped = css.replace(/@import\s+url\(\s*['"]?https?:\/\/fonts\.googleapis\.com[^)]*\)\s*;?/g, '');
					if (stripped !== css) {
						compilation.updateAsset(name, new sources.RawSource(stripped));
					}
				}
			});
		});
	}
}

// Drops CSS selectors that come from the shared bpl-tools stylesheets but must
// not ship in the free plugin. A rule left with no selector is removed; a rule
// that also targets other selectors keeps those. Temporary until bpl-tools
// itself changes (see WPORG-AUDIT.md, items 6 and 8).
//
// wordpress.org: no Pro-lock styling (the "Pro" label next to locked controls,
// the "premium" notice); free never renders those classes.
const PRO_LOCK_SELECTOR = /\.(labelPro|bplProIdentifier|bPlProBadge)\b|\.bPlNotice\.premium\b/;
// wordpress.org: the dashboard must not hide other plugins' or core admin notices.
// bpl-tools/Admin/style.scss hides every .notice (and the Freemius ones) on any
// page that loads the dashboard CSS. Only these exact, unscoped selectors go;
// notice styling scoped inside the dashboard stays.
const HIDE_NOTICES_SELECTOR = /^(\.notice|\.fs-notice|\.fs-has-title|\.fs_notice_board|div\.fs-notice\.(promotion|success|updated))$/;
const STRIP_SELECTOR = (s) => PRO_LOCK_SELECTOR.test(s) || HIDE_NOTICES_SELECTOR.test(s.trim());
class StripSelectors {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		const postcss = require('postcss');
		compiler.hooks.thisCompilation.tap('StripSelectors', (compilation) => {
			compilation.hooks.processAssets.tap({ name: 'StripSelectors', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1 }, (assets) => {
				for (const name of Object.keys(assets)) {
					if (!name.endsWith('.css')) {
						continue;
					}
					const css = assets[name].source().toString();
					if (!PRO_LOCK_SELECTOR.test(css) && !/notice/.test(css)) {
						continue;
					}
					const root = postcss.parse(css);
					let changed = false;
					root.walkRules((rule) => {
						const keep = rule.selectors.filter((s) => !STRIP_SELECTOR(s));
						changed = changed || keep.length !== rule.selectors.length;
						if (!keep.length) {
							rule.remove();
						} else if (keep.length !== rule.selectors.length) {
							rule.selectors = keep;
						}
					});
					// Drop @media / @supports blocks left empty.
					root.walkAtRules((at) => {
						if (at.nodes && !at.nodes.length) {
							at.remove();
						}
					});
					if (changed) {
						compilation.updateAsset(name, new sources.RawSource(root.toString()));
					}
				}
			});
		});
	}
}

// wordpress.org: every PHP file needs the ABSPATH guard. wp-scripts writes the
// *.asset.php files as "<?php return array(...);" without one; add it once they
// exist (they are emitted at the ANALYSE stage, so run at REPORT, later).
const ABSPATH_GUARD = "if ( ! defined( 'ABSPATH' ) ) { exit; }";
class GuardAssetPhp {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;
		compiler.hooks.thisCompilation.tap('GuardAssetPhp', (compilation) => {
			compilation.hooks.processAssets.tap({ name: 'GuardAssetPhp', stage: Compilation.PROCESS_ASSETS_STAGE_REPORT }, (assets) => {
				for (const name of Object.keys(assets)) {
					if (!name.endsWith('.asset.php')) {
						continue;
					}
					const php = assets[name].source().toString();
					if (php.startsWith('<?php') && !php.includes('ABSPATH')) {
						compilation.updateAsset(name, new sources.RawSource(php.replace(/^<\?php\s*/, `<?php ${ABSPATH_GUARD} `)));
					}
				}
			});
		});
	}
}

const PUBLIC_IMAGES = path.resolve(__dirname, 'public/images');

module.exports = {
  ...defaultConfig,
  entry: {
    ...defaultConfig.entry(),
    "admin-dashboard": "./src/admin/dashboard.js",
    "admin-post": "./src/admin/post.js",
    "admin-promo": "./src/admin/promo/index.js",
  },
  plugins: [
    ...plugins,
    new ESLintPlugin(),
    new StripRemoteFontImports(),
    new StripSelectors(),
    new GuardAssetPhp(),
  ],
  // Files imported from ../bpl-tools resolve their packages from this plugin's
  // node_modules first, so `npm ci` here is all a rebuild needs (bpl-tools only
  // has to be checked out next to this folder; see readme.txt "Source code").
  resolve: {
    ...defaultConfig.resolve,
    modules: [ path.resolve( __dirname, 'node_modules' ), 'node_modules' ],
  },
  module: {
    ...defaultConfig.module,
    rules: [
      // wp-scripts copies imported images into build/images/. Pictures from
      // public/images/ already ship there, so they are not copied: the import
      // gives their URL in public/images/ (build/../public/images/...), and each
      // picture ships once.
      ...defaultConfig.module.rules.map((rule) =>
        rule.type === 'asset/resource' && String(rule.test).includes('webp')
          ? { ...rule, exclude: PUBLIC_IMAGES }
          : rule
      ),
      {
        test: /\.(png|jpe?g|gif|webp)$/i,
        include: PUBLIC_IMAGES,
        type: 'asset/resource',
        generator: { emit: false, filename: '../[path][name][ext]' },
      },
      // wordpress.org: every translatable string needs this plugin's text domain.
      // bpl-tools calls __() without one; add it before Babel compiles the file
      // (build-tools/add-text-domain-loader.js). Runs on our own src too, as a
      // safety net.
      {
        test: /\.jsx?$/,
        enforce: 'pre',
        include: [ path.resolve( __dirname, '../bpl-tools' ), path.resolve( __dirname, 'src' ) ],
        exclude: /node_modules/,
        use: {
          loader: path.resolve( __dirname, 'build-tools/add-text-domain-loader.js' ),
          options: { domain: 'alert-box-block' },
        },
      },
      // wordpress.org: no premium branches in the free build. The bpl-tools
      // dashboard branches on an isPremium prop that is always false here; make
      // it a constant so the minifier drops those branches
      // (build-tools/strip-premium-loader.js).
      {
        test: /\.jsx?$/,
        enforce: 'pre',
        include: [ path.resolve( __dirname, '../bpl-tools' ), path.resolve( __dirname, 'src' ) ],
        exclude: /node_modules/,
        use: { loader: path.resolve( __dirname, 'build-tools/strip-premium-loader.js' ) },
      },
    ],
  },
  optimization: {},
};
