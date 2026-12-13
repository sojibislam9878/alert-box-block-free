/**
 * Cleans the block settings that Style.js prints into a <style> element.
 *
 * Block settings come from anyone who can edit a post (contributors too), and
 * WordPress only strips HTML tags from them, not CSS. A value like
 * `red}body{display:none` or `red;position:fixed` would otherwise end its rule or
 * add declarations to it. So every string is checked, and any value that could
 * do that is dropped (the default style applies instead), never half-repaired.
 */

// Ends or escapes a declaration/rule, opens an at-rule, a comment, or loads something.
const UNSAFE = /[{}<>;\\@]|\/\*|\*\/|url\s*\(|expression\s*\(|image-set\s*\(|javascript:/i;

// eslint-disable-next-line no-control-regex
const CONTROL = /[\u0000-\u001F\u007F]+/g;

export const cssValue = ( value ) => {
	if ( 'number' === typeof value ) {
		return Number.isFinite( value ) ? value : '';
	}
	if ( 'string' !== typeof value ) {
		return value;
	}
	const v = value.replace( CONTROL, ' ' ).trim();
	return UNSAFE.test( v ) ? '' : v;
};

// Same check for every string inside an object or array (colors, border, shadow, ...).
export const cssDeep = ( value ) => {
	if ( Array.isArray( value ) ) {
		return value.map( cssDeep );
	}
	if ( value && 'object' === typeof value ) {
		return Object.fromEntries( Object.entries( value ).map( ( [ k, v ] ) => [ k, cssDeep( v ) ] ) );
	}
	return cssValue( value );
};

// A single length such as 400px, 80%, 2.5em; anything else falls back.
const LENGTH = /^-?\d*\.?\d+(px|%|em|rem|vw|vh|ch|ex|vmin|vmax|pt|cm|mm|in)?$/;
export const cssLength = ( value, fallback = '' ) => {
	const v = cssValue( 'number' === typeof value ? `${ value }px` : value );
	return 'string' === typeof v && ( 'auto' === v || LENGTH.test( v ) ) ? v : fallback;
};

export const oneOf = ( value, allowed, fallback ) => ( allowed.includes( value ) ? value : fallback );

// Font names: letters, digits, spaces and hyphens only (they also go into the Google Fonts URL).
const FONT_NAME = /^[A-Za-z0-9 _-]+$/;
export const cssTypography = ( typography ) => {
	const t = cssDeep( typography || {} );
	if ( t.fontFamily && ! FONT_NAME.test( t.fontFamily ) ) {
		t.fontFamily = 'Default';
	}
	if ( t.fontCategory && ! FONT_NAME.test( t.fontCategory ) ) {
		t.fontCategory = 'sans-serif';
	}
	if ( t.fontVariant && ! /^\d{3}i?$/.test( String( t.fontVariant ) ) ) {
		t.fontVariant = 400;
	}
	// Alerts saved before 1.1.4 store font sizes as plain numbers (25, not "25px"). The text CSS adds
	// the unit itself, but the icon size (Style.js) prints the value as is, and "width: 25" is
	// ignored, so the icon grew to fill the alert. Give every bare number a px unit.
	const px = ( v ) => ( 'number' === typeof v || ( 'string' === typeof v && /^\d*\.?\d+$/.test( v ) ) ? `${ v }px` : v );
	if ( t.fontSize && 'object' === typeof t.fontSize ) {
		t.fontSize = Object.fromEntries( Object.entries( t.fontSize ).map( ( [ k, v ] ) => [ k, px( v ) ] ) );
	} else if ( undefined !== t.fontSize && null !== t.fontSize && '' !== t.fontSize ) {
		t.fontSize = { desktop: px( t.fontSize ) };
	}
	return t;
};
