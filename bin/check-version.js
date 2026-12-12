/**
 * Release preflight: the version must agree everywhere wordpress.org reads it.
 *
 *   plugin.php   " * Version: x.y.z"             ← the plugin version
 *   plugin.php   define( 'ALERTBOXBLOCK_VERSION', … 'x.y.z' )  ← asset cache-busting
 *   readme.txt   "Stable tag: x.y.z"             ← wordpress.org
 *   readme.txt   "= x.y.z" changelog entry       ← so every release is documented
 *   "Requires at least" / "Requires PHP"          ← same value in plugin.php and readme.txt,
 *                                                  a plain x.y (wordpress.org rejects e.g. "6.5+")
 *
 * Exits non-zero with a list of mismatches, so `npm run release` stops before
 * building a zip wordpress.org would reject or mislabel.
 *
 * Usage: npm run check-version
 */
const fs = require( 'fs' );
const path = require( 'path' );

const root = path.join( __dirname, '..' );
const read = ( f ) => fs.readFileSync( path.join( root, f ), 'utf8' );

const plugin = read( 'plugin.php' );
const readme = read( 'readme.txt' );

const header = ( plugin.match( /^\s*\*\s*Version:\s*([\d.]+)/m ) || [] )[ 1 ];
const constant = ( plugin.match( /define\(\s*'ALERTBOXBLOCK_VERSION'[^;]*'([\d.]+)'\s*\)/ ) || [] )[ 1 ];
const stable = ( readme.match( /^Stable tag:\s*([\d.]+)/m ) || [] )[ 1 ];

const problems = [];
if ( ! header ) {
	problems.push( 'plugin.php has no "Version:" header.' );
}
if ( constant !== header ) {
	problems.push( `ALERTBOXBLOCK_VERSION fallback is ${ constant || 'missing' }, plugin header is ${ header }.` );
}
if ( stable !== header ) {
	problems.push( `readme.txt Stable tag is ${ stable || 'missing' }, plugin header is ${ header }.` );
}
if ( header && ! new RegExp( `^=\\s*${ header.replace( /\./g, '\\.' ) }\\b`, 'm' ).test( readme ) ) {
	problems.push( `readme.txt has no "= ${ header } =" changelog entry.` );
}


// "Requires at least" / "Requires PHP" must match and be plain numbers.
for ( const field of [ 'Requires at least', 'Requires PHP' ] ) {
	const re = new RegExp( '^[\\s*]*' + field + ':\\s*(.+?)\\s*$', 'm' );
	const inPlugin = ( plugin.match( re ) || [] )[ 1 ];
	const inReadme = ( readme.match( re ) || [] )[ 1 ];
	if ( ! inPlugin || ! inReadme ) {
		problems.push( `"${ field }" is missing from ${ ! inPlugin ? 'plugin.php' : 'readme.txt' }.` );
	} else if ( inPlugin !== inReadme ) {
		problems.push( `"${ field }" is ${ inPlugin } in plugin.php but ${ inReadme } in readme.txt.` );
	} else if ( ! /^\d+\.\d+$/.test( inPlugin ) ) {
		problems.push( `"${ field }: ${ inPlugin }" must be a plain major version like 6.5.` );
	}
}

if ( problems.length ) {
	// eslint-disable-next-line no-console
	console.error( '\n✖ Version check failed:\n  - ' + problems.join( '\n  - ' ) + '\n' );
	process.exit( 1 );
}

// eslint-disable-next-line no-console
console.log( `✓ Version ${ header } is consistent (plugin header, ALERTBOXBLOCK_VERSION, Stable tag, changelog, Requires at least / PHP).` );
