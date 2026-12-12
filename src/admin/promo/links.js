// Demo / video links — used by the dashboard (Blocks, Demos and the ProAds card).

// Fallbacks for any block below without its own link.
export const promoLinks = {
	demo: 'https://sectionswp.com/demo/alert-box-block-2/',
	video: '',
};

// Per-block "Live demo" / "Watch video" links. Blocks without their own
// demo yet fall back to promoLinks.
export const blockLinks = {
	alert: { demo: 'https://sectionswp.com/demo/alert-box-block-2/', video: '' }, // Alert Box (free)
	bar: { demo: 'https://sectionswp.com/demo/alert-box-block-announcement-bar/', video: '' }, // Announcement Bar (Pro)
	countdown: { demo: 'https://sectionswp.com/demo/alert-box-block-countdown-alert/', video: '' }, // Countdown Alert (Pro)
	popup: { demo: 'https://sectionswp.com/demo/alert-box-block-popup-alert/', video: '' }, // Popup Alert (Pro)
	toast: { demo: 'https://sectionswp.com/demo/alert-box-block-toast-notifications/', video: '' }, // Toast Notifications (Pro)
	ticker: { demo: 'https://sectionswp.com/demo/alert-box-block-news-ticker/', video: '' }, // News Ticker (Pro)
};

export const linksFor = ( key ) => ( {
	demo: blockLinks[ key ]?.demo || promoLinks.demo,
	video: blockLinks[ key ]?.video || promoLinks.video,
} );
