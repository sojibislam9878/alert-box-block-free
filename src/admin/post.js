import { __ } from '@wordpress/i18n';

import './post.scss';

window.alertboxblockCopyShortcode = (id) => {
	const input = document.querySelector(`#bPlAdminShortcode-${id} input`);
	const tooltip = document.querySelector(`#bPlAdminShortcode-${id} .tooltip`);

	if (!input || !tooltip) return;

	const setTooltip = (text) => {
		tooltip.textContent = text;
	};

	const reset = () => {
		setTimeout(() => {
			setTooltip(__('Copy To Clipboard', 'alert-box-block'));
		}, 1500);
	};

	const onSuccess = () => {
		setTooltip(__('Copied Successfully!', 'alert-box-block'));
		reset();
	};

	const onFailure = () => {
		setTooltip(__('Copy failed — please copy manually.', 'alert-box-block'));
		reset();
	};

	// Fallback: plain-http sites (no Clipboard API) or a refused clipboard request.
	const legacyCopy = () => {
		input.focus();
		input.select();
		input.setSelectionRange(0, input.value.length);
		try {
			document.execCommand('copy') ? onSuccess() : onFailure();
		} catch (e) {
			onFailure();
		}
	};

	if (navigator.clipboard?.writeText && window.isSecureContext) {
		navigator.clipboard.writeText(input.value).then(onSuccess, legacyCopy);
		return;
	}
	legacyCopy();
};
