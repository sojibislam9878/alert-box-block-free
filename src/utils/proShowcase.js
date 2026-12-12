import { __ } from '@wordpress/i18n';

import { linksFor, promoLinks } from '../admin/promo/links';
import { images } from './images';
import announcementBarIcon from '../admin/proIcons/announcement-bar';
import countdownAlertIcon from '../admin/proIcons/countdown-alert';
import popupAlertIcon from '../admin/proIcons/popup-alert';
import toastNotificationIcon from '../admin/proIcons/toast-notification';
import newsTickerIcon from '../admin/proIcons/news-ticker';

/**
 * What Alert Box Block Pro (a separate plugin) adds — names, a one-line
 * description, a preview picture and a live-demo link.
 *
 * Informational only: nothing listed here exists in this plugin's code. The
 * pictures ship with the plugin (see images.js).
 */

export const proDemoUrl = promoLinks.demo;
// Freemius hosted checkout for Alert Box Block Pro (product 21427, Pro plan): it shows the plans and
// prices. Used where the dashboard Pricing tab isn't available (users who can't manage options).
export const proPricingUrl = 'https://checkout.freemius.com/product/21427/plan/35743/?billing_cycle=lifetime';

export const proThemes = [
	{ key: 'alert', label: __( 'Alert', 'alert-box-block' ) },
	{ key: 'error2', label: __( 'Error 2', 'alert-box-block' ) },
	{ key: 'informationurl', label: __( 'Info URL', 'alert-box-block' ) },
	{ key: 'informationbookmark', label: __( 'Info Bookmark', 'alert-box-block' ) },
	{ key: 'informationbasic', label: __( 'Info Basic', 'alert-box-block' ) },
	{ key: 'adminsettings', label: __( 'Admin Settings', 'alert-box-block' ) },
	{ key: 'admininfo', label: __( 'Admin Info', 'alert-box-block' ) },
	{ key: 'adminpermission', label: __( 'Admin Permission', 'alert-box-block' ) },
	{ key: 'adminalert', label: __( 'Admin Alert', 'alert-box-block' ) },
	{ key: 'file', label: __( 'File', 'alert-box-block' ) },
	{ key: 'tip', label: __( 'Tip', 'alert-box-block' ) },
].map( ( theme ) => ( { ...theme, image: images.themes[ theme.key ] } ) );

export const proBlocks = [
	{ key: 'announcement-bar', link: 'bar', icon: announcementBarIcon, title: __( 'Announcement Bar', 'alert-box-block' ), hook: __( 'Sticky promo bar with countdown, schedule and dismiss memory', 'alert-box-block' ) },
	{ key: 'countdown-alert', link: 'countdown', icon: countdownAlertIcon, title: __( 'Countdown Alert', 'alert-box-block' ), hook: __( 'Fixed or evergreen sale timers that create urgency', 'alert-box-block' ) },
	{ key: 'popup-alert', link: 'popup', icon: popupAlertIcon, title: __( 'Popup Alert', 'alert-box-block' ), hook: __( 'Exit-intent, scroll, delay or click popups with coupon codes', 'alert-box-block' ) },
	{ key: 'toast-notification', link: 'toast', icon: toastNotificationIcon, title: __( 'Toast Notifications', 'alert-box-block' ), hook: __( 'Rotating social-proof toasts in any screen corner', 'alert-box-block' ) },
	{ key: 'news-ticker', link: 'ticker', icon: newsTickerIcon, title: __( 'News Ticker', 'alert-box-block' ), hook: __( 'Breaking-news ticker from your posts or custom items', 'alert-box-block' ) },
].map( ( block ) => ( { ...block, image: images.blocks[ block.key ], demo: linksFor( block.link ).demo } ) );
