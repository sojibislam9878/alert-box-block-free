/**
 * One command for a release zip: every check, a clean build, then the zip.
 *
 *   1. Version check     plugin.php / readme.txt agree (bin/check-version.js), and the
 *                        source is committed and tagged v<version>: the readme tells
 *                        reviewers that tag rebuilds this zip. ALLOW_DIRTY=1 skips the
 *                        git part for a local test zip (never upload that one).
 *   2. JS lint           eslint src
 *   3. PHP syntax        php -l on every shipped PHP file
 *   4. Clean build       build/ is deleted, then wp-scripts build
 *   5. Build check       required files present, no Google Fonts @import in CSS,
 *                        no unscoped shared CSS (.mt10, editor-wide rules),
 *                        no images loaded from a bPlugins server (public/images)
 *   6. Zip               bin/plugin-zip.js --out zip: secrets and Pro / licence
 *                        code audit, then <root>/zip/alert-box-block.zip
 *
 * Stops at the first failure, so a zip in zip/ always passed every step.
 *
 * PHP: uses $PHP_BIN, else `php` on PATH, else the newest PHP from Local
 * (Local by Flywheel). Without any PHP the syntax step is skipped with a warning.
 *
 * Usage: npm run zip
 */
const fs = require( 'fs' );
const os = require( 'os' );
const path = require( 'path' );
const { spawnSync } = require( 'child_process' );

const ROOT = path.join( __dirname, '..' );
const OUT_DIR = 'zip';

/* eslint-disable no-console */
const step = ( n, title ) => console.log( `\n── ${ n }/6  ${ title } ${ '─'.repeat( Math.max( 0, 50 - title.length ) ) }` );
const fail = ( msg ) => {
	console.error( `\n✖ ${ msg }\n✖ No zip was made.\n` );
	process.exit( 1 );
};
const run = ( cmd, args, label ) => {
	// npx is a .cmd on Windows and needs a shell; node itself must not get one
	// (its path, C:\Program Files\..., would split at the space).
	const useShell = 'win32' === process.platform && 'npx' === cmd;
	const r = useShell
		? spawnSync( [ cmd, ...args ].join( ' ' ), { cwd: ROOT, stdio: 'inherit', shell: true } )
		: spawnSync( cmd, args, { cwd: ROOT, stdio: 'inherit' } );
	if ( 0 !== r.status ) {
		fail( `${ label } failed.` );
	}
};

// A failed run must not leave the last zip behind looking like a fresh one.
fs.rmSync( path.join( ROOT, OUT_DIR, 'alert-box-block.zip' ), { force: true } );

// ── 1. Version ──────────────────────────────────────────────────────────────
step( 1, 'Version check' );
run( process.execPath, [ path.join( __dirname, 'check-version.js' ) ], 'Version check' );

// wordpress.org: the readme names a public git tag as the source of this release, so the zip
// must be built from exactly that commit.
{
	const version = ( fs.readFileSync( path.join( ROOT, 'plugin.php' ), 'utf8' ).match( /^\s*\*\s*Version:\s*(\S+)/m ) || [] )[ 1 ];
	const git = ( args ) => spawnSync( 'git', args, { cwd: ROOT, encoding: 'utf8' } );
	const dirty = git( [ 'status', '--porcelain', '--', 'src', 'build-tools', 'bin', 'includes', 'public', 'plugin.php', 'index.php', 'readme.txt', 'webpack.config.js', 'package.json', 'package-lock.json' ] ).stdout.trim();
	const tags = git( [ 'tag', '--points-at', 'HEAD' ] ).stdout.split( /\s+/ ).filter( Boolean );
	const problems = [];
	if ( dirty ) {
		problems.push( `uncommitted changes:\n    ${ dirty.split( '\n' ).join( '\n    ' ) }` );
	}
	if ( ! tags.includes( `v${ version }` ) ) {
		problems.push( `HEAD is not tagged v${ version } (tags here: ${ tags.join( ', ' ) || 'none' })` );
	}
	if ( problems.length && '1' !== process.env.ALLOW_DIRTY ) {
		fail( `The zip must be built from the committed, tagged source:\n  - ${ problems.join( '\n  - ' ) }\n  Commit, tag v${ version }, then run again. For a local test zip only: ALLOW_DIRTY=1 npm run zip` );
	}
	if ( problems.length ) {
		console.warn( `⚠ ALLOW_DIRTY=1: ${ problems.join( '; ' ) }. This zip is for testing only; do not upload it.` );
	} else {
		console.log( `✓ Source committed and tagged v${ version }.` );
	}
}

// ── 2. JS lint ──────────────────────────────────────────────────────────────
step( 2, 'JS lint' );
run( 'npx', [ 'eslint', 'src' ], 'ESLint' );
console.log( '✓ ESLint passed.' );

// ── 3. PHP syntax ───────────────────────────────────────────────────────────
step( 3, 'PHP syntax' );
const findPhp = () => {
	const ok = ( bin ) => bin && 0 === spawnSync( bin, [ '-v' ], { stdio: 'ignore' } ).status;
	if ( ok( process.env.PHP_BIN ) ) {
		return process.env.PHP_BIN;
	}
	if ( ok( 'php' ) ) {
		return 'php';
	}
	const local = path.join( os.homedir(), 'AppData', 'Roaming', 'Local', 'lightning-services' );
	if ( fs.existsSync( local ) ) {
		const found = fs.readdirSync( local )
			.filter( ( d ) => /^php-\d/.test( d ) )
			.sort( ( a, b ) => b.localeCompare( a, undefined, { numeric: true } ) )
			.map( ( d ) => path.join( local, d, 'bin', 'win64', 'php.exe' ) )
			.find( ok );
		if ( found ) {
			return found;
		}
	}
	return null;
};
const php = findPhp();
if ( ! php ) {
	console.warn( '⚠ No PHP found (set PHP_BIN to a php executable). PHP syntax check skipped.' );
} else {
	const SKIP_DIRS = new Set( [ 'node_modules', 'build', 'old-tag', 'bundled', 'manual-deployment', OUT_DIR ] );
	const files = [];
	const walk = ( dir, isRoot ) => {
		for ( const e of fs.readdirSync( dir, { withFileTypes: true } ) ) {
			if ( e.name.startsWith( '.' ) || ( isRoot && SKIP_DIRS.has( e.name ) ) ) {
				continue;
			}
			const p = path.join( dir, e.name );
			if ( e.isDirectory() ) {
				walk( p, false );
			} else if ( e.name.endsWith( '.php' ) ) {
				files.push( p );
			}
		}
	};
	walk( ROOT, true );
	const bad = [];
	for ( const f of files ) {
		const r = spawnSync( php, [ '-l', f ], { encoding: 'utf8' } );
		if ( 0 !== r.status ) {
			bad.push( `${ path.relative( ROOT, f ) }\n    ${ ( r.stdout + r.stderr ).trim().split( '\n' )[ 0 ] }` );
		}
	}
	if ( bad.length ) {
		fail( `PHP syntax errors:\n  - ${ bad.join( '\n  - ' ) }` );
	}
	const ver = spawnSync( php, [ '-r', 'echo PHP_VERSION;' ], { encoding: 'utf8' } ).stdout;
	console.log( `✓ ${ files.length } PHP files OK (PHP ${ ver }).` );
}

// ── 4. Clean build ──────────────────────────────────────────────────────────
step( 4, 'Clean build' );
fs.rmSync( path.join( ROOT, 'build' ), { recursive: true, force: true } );
run( 'npx', [ 'wp-scripts', 'build', '--webpack-copy-php' ], 'Build' );

// ── 5. Build check ──────────────────────────────────────────────────────────
step( 5, 'Build check' );
const BUILD = path.join( ROOT, 'build' );
const required = [
	'block.json', 'render.php', 'index.js', 'index.asset.php', 'index.css',
	'view.js', 'view.css', 'admin-dashboard.js', 'admin-promo.js', 'admin-post.js',
];
const missing = required.filter( ( f ) => ! fs.existsSync( path.join( BUILD, f ) ) );
if ( missing.length ) {
	fail( `Build is missing: ${ missing.join( ', ' ) }` );
}
const problems = [];
for ( const e of fs.readdirSync( BUILD, { withFileTypes: true, recursive: true } ) ) {
	if ( ! e.isFile() ) {
		continue;
	}
	const p = path.join( e.parentPath || e.path, e.name );
	const rel = path.relative( BUILD, p ).split( path.sep ).join( '/' );
	// wordpress.org: the plugin's pictures ship with it (public/images, linked
	// by webpack); none may load from a bPlugins server.
	if ( /\.(js|css)$/.test( e.name ) && /https?:\/\/[^"'`\s)]*bplugins\.com\/[^"'`\s)]*\.(png|jpe?g|gif|webp|svg)\b/i.test( fs.readFileSync( p, 'utf8' ) ) ) {
		problems.push( `${ rel }: loads an image from a bPlugins server (ship it in public/images instead)` );
	}
	if ( e.name.endsWith( '.css' ) && /@import\s+url\(\s*['"]?https?:\/\/fonts\.googleapis\.com/.test( fs.readFileSync( p, 'utf8' ) ) ) {
		problems.push( `${ rel }: loads Google Fonts on its own` );
	}
	// Pro-lock styling (see StripProLockStyles in webpack.config.js) must not ship.
	if ( e.name.endsWith( '.css' ) && /\.(labelPro|bplProIdentifier|bPlProBadge)\b|\.bPlNotice\.premium\b/.test( fs.readFileSync( p, 'utf8' ) ) ) {
		problems.push( `${ rel }: contains Pro-lock CSS (.labelPro, .bPlNotice.premium, ...)` );
	}
	// The dashboard must not hide other plugins' or core admin notices (see
	// StripSelectors in webpack.config.js): no rule may target bare .notice etc.
	if ( e.name.endsWith( '.css' ) ) {
		const hides = [];
		require( 'postcss' ).parse( fs.readFileSync( p, 'utf8' ) ).walkRules( ( rule ) => {
			rule.selectors.filter( ( s ) => /^(\.notice|\.fs-notice|\.fs-has-title|\.fs_notice_board|div\.fs-notice\.(promotion|success|updated))$/.test( s.trim() ) ).forEach( ( s ) => hides.push( s ) );
		} );
		if ( hides.length ) {
			problems.push( `${ rel }: has rules for all admin notices (${ [ ...new Set( hides ) ].join( ', ' ) })` );
		}
	}
	// Shared bpl-tools CSS must stay scoped to the plugin's own UI (see ScopeSharedCSS in
	// webpack.config.js): no bare spacing helpers and no rules for the whole block editor.
	if ( e.name.endsWith( '.css' ) ) {
		const leaks = [];
		require( 'postcss' ).parse( fs.readFileSync( p, 'utf8' ) ).walkRules( ( rule ) => {
			rule.selectors.filter( ( s ) => /^\.(gap|mt|mb|ml|mr)\d+$|^\.isFeatured\b|^\.dashboardBlocks\b|^\.edit-post-visual-editor \.editor-styles-wrapper$|^(\.block-editor-block-list__block|\.wp-block)\[data-align=["']?full["']?\]$|^\.components-button\.has-icon \.dashicon$/.test( s.trim() ) ).forEach( ( s ) => leaks.push( s.trim() ) );
		} );
		if ( leaks.length ) {
			problems.push( `${ rel }: unscoped shared CSS (${ [ ...new Set( leaks ) ].slice( 0, 5 ).join( ', ' ) })` );
		}
	}
	// Every translatable string needs the text domain (see
	// build-tools/add-text-domain-loader.js). In the minified build a call
	// without one reads (0,x.__)("Text").
	if ( e.name.endsWith( '.js' ) ) {
		const str = '"(?:[^"\\\\]|\\\\.)*"';
		const bare = ( fs.readFileSync( p, 'utf8' ).match( new RegExp( `\\.__\\)\\(${ str }\\)`, 'g' ) ) || [] ).length;
		if ( bare ) {
			problems.push( `${ rel }: ${ bare } translation call(s) without the alert-box-block text domain` );
		}
		// No premium branches (see build-tools/strip-premium-loader.js).
		if ( /\bisPremium\b/.test( fs.readFileSync( p, 'utf8' ) ) ) {
			problems.push( `${ rel }: still branches on isPremium` );
		}
	}
}
if ( problems.length ) {
	fail( `Build check failed:\n  - ${ problems.join( '\n  - ' ) }` );
}
console.log( '✓ Build complete, images bundled, no remote font imports, no Pro-lock CSS, no unscoped shared CSS, admin notices not hidden, every string has the text domain, no isPremium branches.' );

// ── 6. Zip ──────────────────────────────────────────────────────────────────
step( 6, 'Zip' );
run( process.execPath, [ path.join( __dirname, 'plugin-zip.js' ), '--out', OUT_DIR ], 'Zip' );
console.log( '\n✓ All checks passed.\n' );
