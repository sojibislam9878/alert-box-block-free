import { useState } from 'react';
import { __ } from '@wordpress/i18n';
import apiFetch from '@wordpress/api-fetch';

// Only the page styles of the shared Settings page; its uninstall "Danger Zone" is not used.
import '../../../../bpl-tools/Admin/Settings/style.scss';

const OPTION = 'alertboxblock_google_fonts';

/**
 * Settings tab: "Allow Google Fonts". Saved through the core /wp/v2/settings endpoint,
 * which checks manage_options and the REST nonce.
 */
const Settings = ({ googleFonts = false }) => {
	const [enabled, setEnabled] = useState(true === googleFonts);
	const [isLoading, setIsLoading] = useState(false);
	const [notice, setNotice] = useState('');

	const toggle = () => {
		if (isLoading) return;
		const next = !enabled;
		setIsLoading(true);
		setNotice('');

		apiFetch({ path: '/wp/v2/settings', method: 'POST', data: { [OPTION]: next } })
			.then((res) => {
				setEnabled(true === res?.[OPTION]);
				setNotice(__('Saved.', 'alert-box-block'));
			})
			.catch(() => setNotice(__('Failed to save setting.', 'alert-box-block')))
			.finally(() => setIsLoading(false));
	};

	return <div className='bPlDashboardSettings'>
		<header className='settingsHero'>
			<span className='settingsEyebrow'>{__('Settings', 'alert-box-block')}</span>
			<h1>{__('Manage plugin preferences', 'alert-box-block')}</h1>
		</header>

		<section className='settingsCard'>
			<header className='settingsCardHead'>
				<div>
					<h2>{__('Allow Google Fonts', 'alert-box-block')}</h2>
					<p>{__('When this is on, an alert whose Typography uses a Google font loads that font from Google (fonts.googleapis.com and fonts.gstatic.com), in the editor and for visitors. Google receives the visitor\'s IP address and browser details. When it is off, nothing is loaded from Google, and such an alert uses the font only if it is already installed on the visitor\'s device (otherwise a similar system font).', 'alert-box-block')}</p>
				</div>
			</header>

			<footer className='settingsCardFoot'>
				<div className='toggleRow'>
					<label className='settingsToggle'>
						<input type='checkbox' checked={enabled} onChange={toggle} disabled={isLoading} aria-label={__('Allow Google Fonts', 'alert-box-block')} />
						<span className='toggleSlider' />
					</label>

					<div className='toggleLabel'>
						<strong>{enabled ? __('On', 'alert-box-block') : __('Off', 'alert-box-block')}</strong>
						<span role='status'>{notice}</span>
					</div>
				</div>

				{isLoading && <span className='settingsSaving'>{__('Saving…', 'alert-box-block')}</span>}
			</footer>
		</section>
	</div>;
};

export default Settings;
