/**
 * Build the wordpress.org plugin zip at manual-deployment/alert-box-block.zip.
 *
 * This is the FREE plugin: it ships the runtime build wrapped in a top-level
 * `alert-box-block/` folder (no vendor/: freemius-lite is paused). Alert Box Block
 * Pro is a separate plugin (its own repo) and none of its code may ship here —
 * the "forbidden" check below refuses to zip if any of it slips back in
 * (wordpress.org Guideline 5: no locked or licence-gated code).
 * The human-readable source (src/, build-tools/, package.json, package-lock.json,
 * webpack.config.js) is NOT shipped, to keep the zip small: it is published in the
 * public repo https://github.com/sojibislam9878/alert-box-block-free, which the
 * readme's Source code section links, with a tag per release (wordpress.org
 * Guideline 4). Push the release tag before uploading the zip.
 * Excludes node_modules and other dev-only files.
 *
 * SECURITY: gulpfile.js and every freemius-config*.json are excluded on purpose.
 * freemius-config.json holds the live Freemius API secret key; shipping it inside
 * the plugin zip would hand that key to Freemius and to every customer who
 * downloads the plugin. Neither is needed at runtime — they are deploy tooling.
 *
 * Plain Node (no bash / rsync), so it runs the same from cmd, PowerShell, Git
 * Bash, macOS and Linux. Zips with the `zip` CLI when present, otherwise (Windows)
 * with bin/zip-fallback.ps1, which writes spec-correct forward-slash entries —
 * PowerShell's Compress-Archive writes backslashes that Freemius rejects.
 *
 * Usage: npm run pluginzip   (or: npm run plugin-zip)
 *        node bin/plugin-zip.js --out zip   (write to <root>/zip instead;
 *        npm run zip does this after all checks and a clean build)
 */
const fs = require( 'fs' );
const path = require( 'path' );
const { execFileSync, spawnSync } = require( 'child_process' );

const SLUG = 'alert-box-block';
const ROOT = path.join( __dirname, '..' );
const outArg = process.argv.indexOf( '--out' );
const OUT_DIR = outArg > -1 && process.argv[ outArg + 1 ] ? process.argv[ outArg + 1 ] : 'manual-deployment';
const OUT = path.join( ROOT, OUT_DIR );
const STAGE = path.join( OUT, SLUG );
const ZIP = path.join( OUT, `${ SLUG }.zip` );

// Root-level entries that never ship.
const ROOT_EXCLUDE = new Set( [
	'node_modules',
	'bin',
	'workflow',
	'old-tag',
	'bundled',
	'pcp-report',
	'manual-deployment',
	'zip',
	'ci', // CI staging (.github/workflows/wporg.yml)
	'gulpfile.js',
	'gulpfile.mjs',
	'todo.txt',
	'pluginissue.md',
	// Source and build setup: published in the public repo instead (see above).
	'src',
	'build-tools',
	'package.json',
	'package-lock.json',
	'webpack.config.js',
	'phpcs.xml.dist', // CI only (.github/workflows/wporg.yml)
] );

// Excluded at any depth.
const skip = ( name, isRoot ) =>
	( isRoot && ( ROOT_EXCLUDE.has( name ) || name.startsWith( '.' ) || /^freemius-config.*\.json$/.test( name ) ) ) ||
	name.endsWith( '.zip' ) ||
	name.endsWith( '.md' ) ||
	// Dotfiles at any depth: .DS_Store, .gitkeep placeholders, editor files
	name.startsWith( '.' );

const fail = ( msg ) => {
	// eslint-disable-next-line no-console
	console.error( `✖ ${ msg }` );
	process.exit( 1 );
};

// Refuse to package a half-built plugin.
if ( ! fs.existsSync( path.join( ROOT, 'build', 'index.js' ) ) ) {
	fail( 'build/ is missing — run `npm run build` first.' );
}

// Paused, kept in the repo for later: the freemius-lite SDK (opt-in usage data)
// is not loaded since 2.2.0 and must not ship while paused. To turn it back on,
// see RELEASE.md ("freemius-lite"): delete PAUSED and the two "paused" lines in
// forbiddenPaths below, and load includes/fs-lite.php again in plugin.php.
const PAUSED = [ 'vendor', 'includes/fs-lite.php' ];

fs.rmSync( STAGE, { recursive: true, force: true } );
fs.rmSync( ZIP, { force: true } );
fs.mkdirSync( STAGE, { recursive: true } );

// ── Stage ───────────────────────────────────────────────────────────────────
const copy = ( from, to, isRoot = false ) => {
	for ( const entry of fs.readdirSync( from, { withFileTypes: true } ) ) {
		if ( skip( entry.name, isRoot ) ) {
			continue;
		}
		const src = path.join( from, entry.name );
		const dest = path.join( to, entry.name );
		if ( entry.isDirectory() ) {
			fs.mkdirSync( dest, { recursive: true } );
			copy( src, dest );
		} else if ( entry.isFile() ) {
			fs.copyFileSync( src, dest );
		}
	}
};
copy( ROOT, STAGE, true );
for ( const rel of PAUSED ) {
	fs.rmSync( path.join( STAGE, rel ), { recursive: true, force: true } );
}

// Belt and braces: the secret key must never end up in the zip.
const leaked = [];
const scan = ( dir ) => {
	for ( const entry of fs.readdirSync( dir, { withFileTypes: true } ) ) {
		const p = path.join( dir, entry.name );
		if ( entry.isDirectory() ) {
			scan( p );
		} else if ( /^(freemius-config.*\.json|gulpfile\.js)$/.test( entry.name ) ) {
			leaked.push( path.relative( STAGE, p ) );
		}
	}
};
scan( STAGE );
if ( leaked.length ) {
	fs.rmSync( STAGE, { recursive: true, force: true } );
	fail( `Refusing to zip deploy secrets: ${ leaked.join( ', ' ) }` );
}

// wordpress.org: the free zip must hold no Pro / licence code and no local
// secrets. Paths and code markers that must never ship:
const forbiddenPaths = [
	/(^|\/)\.env(\..*)?$/, // local secrets (licence key)
	/(^|\/)\.wordpress-org(\/|$)/, // SVN /assets source images
	/^vendor\/freemius(\/|$)/, // premium Freemius SDK (licence checks)
	/^includes\/(LicenseActivation|fs|DisabledBlocks)\.php$/,
	/^build\/blocks(\/|$)/, // Pro blocks
	/^vendor\/freemius-lite(\/|$)/, // paused SDK (see PAUSED above)
	/^includes\/fs-lite\.php$/, // paused SDK loader
];
const forbiddenCode = [
	/alertboxblock_is_premium/,
	/can_use_premium_code/,
	/pipecheck/,
	/activate_license|LicenseActivation|licenseActiveNonce/,
	/BControlPro|bPlProModal/,
	/@fs_premium_only/,
];
const forbidden = [];
const audit = ( dir ) => {
	for ( const entry of fs.readdirSync( dir, { withFileTypes: true } ) ) {
		const p = path.join( dir, entry.name );
		const rel = path.relative( STAGE, p ).split( path.sep ).join( '/' );
		if ( forbiddenPaths.some( ( re ) => re.test( rel ) ) ) {
			forbidden.push( rel );
			continue;
		}
		if ( entry.isDirectory() ) {
			// The shared lite SDK has its own premium-check stubs; it is the SDK, not plugin code.
			if ( 'vendor/freemius-lite' !== rel ) {
				audit( p );
			}
		} else if ( /\.(php|js)$/.test( entry.name ) && ! /^build\/bpl-icons-/.test( rel ) ) {
			const code = fs.readFileSync( p, 'utf8' );
			// wordpress.org: every PHP file must stop when loaded outside WordPress.
			if ( entry.name.endsWith( '.php' ) && ! /defined\(\s*['"]ABSPATH['"]\s*\)/.test( code.split( '\n' ).slice( 0, 30 ).join( '\n' ) ) ) {
				forbidden.push( `${ rel } (no ABSPATH guard near the top)` );
			}
			const hit = forbiddenCode.find( ( re ) => re.test( code ) );
			if ( hit ) {
				forbidden.push( `${ rel } (contains ${ hit })` );
			}
		}
	}
};
audit( STAGE );
if ( forbidden.length ) {
	fs.rmSync( STAGE, { recursive: true, force: true } );
	fail( `Refusing to zip Pro / licence code or local secrets:\n  - ${ forbidden.join( '\n  - ' ) }` );
}

// ── Zip ─────────────────────────────────────────────────────────────────────
const hasZip = 0 === spawnSync( 'zip', [ '-v' ], { stdio: 'ignore' } ).status;
try {
	if ( hasZip ) {
		execFileSync( 'zip', [ '-rqX', `${ SLUG }.zip`, SLUG ], { cwd: OUT, stdio: 'inherit' } );
	} else if ( 'win32' === process.platform ) {
		execFileSync( 'powershell.exe', [
			'-NoProfile', '-NonInteractive', '-ExecutionPolicy', 'Bypass',
			'-File', path.join( __dirname, 'zip-fallback.ps1' ),
			'-Stage', STAGE,
			'-Zip', ZIP,
		], { stdio: 'inherit' } );
	} else {
		fail( 'No `zip` command found — install zip (e.g. apt install zip) and retry.' );
	}
} finally {
	fs.rmSync( STAGE, { recursive: true, force: true } );
}

const kb = Math.round( fs.statSync( ZIP ).size / 1024 );
// eslint-disable-next-line no-console
console.log( `✓ Created ${ OUT_DIR }/${ SLUG }.zip  (${ kb >= 1024 ? ( kb / 1024 ).toFixed( 1 ) + ' MB' : kb + ' KB' })` );
