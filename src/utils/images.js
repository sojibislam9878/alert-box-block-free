/**
 * Pictures the plugin shows in wp-admin. They ship once, in public/images/, and
 * the build links to them there instead of copying them into build/ (see the
 * public/images rule in webpack.config.js). Nothing is loaded from another
 * server.
 *
 * Used only as <img src> on admin screens: the block editor's "More in Pro"
 * gallery and the dashboard. Each is WebP at about twice the largest size it is
 * shown at.
 */
// Also used by the freemius-lite opt-in screen (includes/fs-lite.php).
import logo from '../../public/images/icon.webp';

import adminalert from '../../public/images/themes/adminalert.webp';
import admininfo from '../../public/images/themes/admininfo.webp';
import adminpermission from '../../public/images/themes/adminpermission.webp';
import adminsettings from '../../public/images/themes/adminsettings.webp';
import alert from '../../public/images/themes/alert.webp';
import error2 from '../../public/images/themes/error2.webp';
import file from '../../public/images/themes/file.webp';
import informationbasic from '../../public/images/themes/informationbasic.webp';
import informationbookmark from '../../public/images/themes/informationbookmark.webp';
import informationurl from '../../public/images/themes/informationurl.webp';
import tip from '../../public/images/themes/tip.webp';

import announcementBar from '../../public/images/blocks/announcement-bar.webp';
import countdownAlert from '../../public/images/blocks/countdown-alert.webp';
import newsTicker from '../../public/images/blocks/news-ticker.webp';
import popupAlert from '../../public/images/blocks/popup-alert.webp';
import toastNotification from '../../public/images/blocks/toast-notification.webp';

export const images = {
	logo,
	// Pro theme previews, keyed by theme value.
	themes: {
		adminalert,
		admininfo,
		adminpermission,
		adminsettings,
		alert,
		error2,
		file,
		informationbasic,
		informationbookmark,
		informationurl,
		tip,
	},
	// Pro block previews, keyed by block slug.
	blocks: {
		'announcement-bar': announcementBar,
		'countdown-alert': countdownAlert,
		'news-ticker': newsTicker,
		'popup-alert': popupAlert,
		'toast-notification': toastNotification,
	},
};
