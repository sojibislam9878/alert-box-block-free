import { createRoot } from 'react-dom';

import './style.scss';
import Style from './Components/Common/Style';
import AlertBox from './Components/Common/AlertBox';

import { setGoogleFonts } from '../../bpl-tools/utils/googleFonts';

// Google Fonts follow the "Allow Google Fonts" setting (Alert Box → Help & Demos → Settings;
// see includes/GoogleFonts.php), printed before this script as window.alertboxblockGoogleFonts. While it is off, no request
// goes to Google and the alert uses the theme font.
setGoogleFonts( true === window.alertboxblockGoogleFonts?.enabled );

document.addEventListener('DOMContentLoaded', () => {
	const alertEls = document.querySelectorAll('.wp-block-abb-alert-box');
	alertEls.forEach(alertEl => {
		// Already rendered (the attribute is removed below) or broken markup: skip this alert
		// instead of stopping, so one bad alert never hides the others.
		const raw = alertEl.dataset.attributes;
		if (!raw) return;

		let attributes;
		try {
			attributes = JSON.parse(raw);
		} catch (e) {
			return;
		}

		createRoot(alertEl).render(
			<>
				<Style attributes={attributes} id={alertEl.id} />
				<AlertBox attributes={attributes} alertEl={alertEl} />
			</>,
		);

		alertEl?.removeAttribute('data-attributes');
	});
});
