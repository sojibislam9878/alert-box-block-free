import { useEffect, useRef, useState } from 'react';
import { __ } from '@wordpress/i18n';
import { useSelect } from '@wordpress/data';

import './FrontShortCode.scss';

// The shortcode-generator CPT registered in includes/PostType.php.
const SHORTCODE_POST_TYPE = 'alert-box-block';

/**
 * Shortcode copy bar shown at the top of the block when it's being edited
 * inside the Alert Box shortcode-generator CPT. Mirrors the Video Player Block
 * experience: the user configures one alert box, then copies its
 * [alert_box id=N] shortcode to use anywhere.
 */
const FrontShortCode = () => {
	const inputRef = useRef(null);
	const resetTimer = useRef(null);
	// The tooltip text lives in React state, so React owns the span's content.
	const [tooltip, setTooltip] = useState(null);

	useEffect(() => () => clearTimeout(resetTimer.current), []);

	const { postType, postId } = useSelect((select) => {
		const editor = select('core/editor');
		return {
			postType: editor?.getCurrentPostType(),
			postId: editor?.getCurrentPostId(),
		};
	}, []);

	if (postType !== SHORTCODE_POST_TYPE || !postId) return null;

	const shortCode = `[alert_box id=${postId}]`;

	const handleCopy = () => {
		const reset = () => {
			clearTimeout(resetTimer.current);
			resetTimer.current = setTimeout(() => setTooltip(null), 1500);
		};
		const onSuccess = () => { setTooltip(__('Copied Successfully!', 'alert-box-block')); reset(); };
		const onFailure = () => { setTooltip(__('Copy failed — copy manually.', 'alert-box-block')); reset(); };

		// The bar lives in the editor iframe while this code runs in the admin
		// page, so use the iframe's own window/document: the page's clipboard is
		// refused while focus is inside the iframe, and on plain-http sites
		// navigator.clipboard does not exist at all.
		const input = inputRef.current;
		const doc = input?.ownerDocument || document;
		const win = doc.defaultView || window;

		const legacyCopy = () => {
			if (!input) return onFailure();
			input.focus();
			input.select();
			input.setSelectionRange(0, shortCode.length);
			try {
				doc.execCommand('copy') ? onSuccess() : onFailure();
			} catch (e) {
				onFailure();
			}
		};

		if (win.navigator.clipboard?.writeText && win.isSecureContext) {
			win.navigator.clipboard.writeText(shortCode).then(onSuccess, legacyCopy);
			return;
		}
		legacyCopy();
	};

	return (
		<div className="abb-shortcode-bar">
			<div className="abb-shortcode-input-group">
				<input ref={inputRef} readOnly value={shortCode} onClick={handleCopy} />

				<button type="button" onClick={handleCopy} className="abb-copy-button">
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
						<rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
						<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
					</svg>

					<span className="abb-tooltip">
						{tooltip || __('Copy To Clipboard', 'alert-box-block')}
					</span>
				</button>
			</div>

			<span className="abb-shortcode-label">
				{__('Copy the shortcode and use it anywhere.', 'alert-box-block')}
			</span>
		</div>
	);
};

export default FrontShortCode;
