// Plugin-local sanitizers for the alert. They build on bpl-tools (left unchanged) but fit what the
// Alert Box editor can produce.
import { sanitizeURL, SVGSanitizer } from '../../../bpl-tools/utils/common';

// Formats the message RichText can add: bold, italic, link, inline code, strikethrough, highlight
// and text colour (mark), subscript, superscript, keyboard, inline image, language (bdo), footnotes.
const ALLOWED_TAGS = ['b', 'strong', 'i', 'em', 'u', 'span', 'a', 'br', 'code', 's', 'del', 'sub', 'sup', 'kbd', 'mark', 'small', 'bdo', 'img'];

// Removed together with their content. Any other tag is unwrapped: the tag goes, its text stays.
const REMOVED_TAGS = ['script', 'style', 'iframe', 'frame', 'frameset', 'object', 'embed', 'template', 'noscript', 'form', 'input', 'textarea', 'select', 'option', 'button', 'svg', 'math', 'link', 'meta', 'base', 'title', 'head'];

const ALLOWED_ATTRS = ['href', 'target', 'rel', 'class', 'style', 'src', 'alt', 'width', 'height', 'dir', 'lang', 'data-fn'];

/**
 * Message HTML for dangerouslySetInnerHTML.
 *
 * Before 2.2.2 the message went through bpl-tools sanitizeHTML, which allows only
 * b/strong/i/em/span/a/br and deletes every other element with its text, so inline code,
 * strikethrough, highlight, sub/superscript and inline images showed in the editor but vanished
 * on the live site. This keeps those formats and unwraps anything else instead of deleting words.
 * Event handlers, scripts and javascript: URLs are still removed. The input is parsed in an inert
 * DOMParser document, so nothing in it runs or loads while it is cleaned.
 */
export const sanitizeMessage = (input) => {
	const doc = new DOMParser().parseFromString(String(input ?? ''), 'text/html');

	doc.body.querySelectorAll('*').forEach((node) => {
		if (!node.isConnected) {
			return; // inside an element removed above
		}

		const tag = node.tagName.toLowerCase();

		if (REMOVED_TAGS.includes(tag)) {
			node.remove();
			return;
		}

		if (!ALLOWED_TAGS.includes(tag)) {
			node.replaceWith(...node.childNodes);
			return;
		}

		[...node.attributes].forEach((attr) => {
			const name = attr.name.toLowerCase();

			if (!ALLOWED_ATTRS.includes(name)) {
				node.removeAttribute(attr.name);
				return;
			}

			if ('href' === name || 'src' === name) {
				const url = sanitizeURL(attr.value, 'src' === name ? ['http:', 'https:'] : undefined);
				if (url) {
					node.setAttribute(name, url);
				} else {
					node.removeAttribute(attr.name);
				}
			}
		});

		if ('img' === tag && !node.getAttribute('src')) {
			node.remove();
			return;
		}

		// A new tab must not get a handle on this page (window.opener).
		if ('_blank' === node.getAttribute('target')) {
			const rel = new Set((node.getAttribute('rel') || '').split(/\s+/).filter(Boolean));
			rel.add('noopener');
			rel.add('noreferrer');
			node.setAttribute('rel', [...rel].join(' '));
		}
	});

	return doc.body.innerHTML;
};

// The bpl-tools SVG sanitizer, without <style> elements: CSS inside an icon is not scoped to the
// icon and would style the whole page. The bundled icon sets don't use <style>.
const iconSanitizer = new SVGSanitizer({
	allowedTags: new SVGSanitizer().defaultOptions.allowedTags.filter((tag) => 'style' !== tag)
});

export const sanitizeIcon = (svg) => iconSanitizer.sanitize(svg);
