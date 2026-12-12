import { createRoot } from 'react-dom/client';
// Registers the 'core' data store: the Welcome overview reads the current user from it.
// Without this import the store only exists when another plugin happens to load it.
import '@wordpress/core-data';

import './dashboard.scss';
import App from './Components/App';
import { dashboardInfo } from './utils/data';

// Reads the JSON printed on the container, renders into it, then removes the attribute.
// The script loads on several plugin admin pages — only some have a mount.
const mount = (id, render) => {
	const el = document.getElementById(id);
	if (!el) {
		return;
	}

	let info = {};
	try {
		const raw = el.dataset.info;
		if (raw && raw !== 'undefined' && raw !== '') {
			info = JSON.parse(raw);
		}
	} catch (e) {
		// eslint-disable-next-line no-console
		console.warn('Alert Box Block: Invalid data JSON', e);
	}

	createRoot(el).render(render(info));

	el.removeAttribute('data-info');
};

document.addEventListener('DOMContentLoaded', () => {
	mount('abbDashboard', (info) => <App {...dashboardInfo(info)} />);
});
