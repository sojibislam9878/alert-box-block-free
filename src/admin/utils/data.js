import { __ } from '@wordpress/i18n';

import { promoLinks } from '../promo/links';
import { gutenbergIcon, customizeIcon, shortcodeIcon } from '../../utils/icons';
import { images } from '../../utils/images';

const slug = 'alert-box-block';

const allDemosUrl = promoLinks.demo;


export const dashboardInfo = (info) => {
	const { version, nonce, adminUrl, pluginUrl = '', googleFonts = false } = info;

	return {
    name: "Alert Box Block",
    displayName: "Alert Box Block - Display Custom Alerts and Messages",
    description:
      "Create and display notices/alerts on the page using the Gutenberg block. it comes up with a few customizable options to design the alert box as you want. Improve the user experience of your website using this block plugin.",
    slug,
    version,
    // No isPremium flag: this is the free plugin, so the shared bpl-tools
    // dashboard shows its "Free Plan" badge and the pricing links (and the
    // build drops its premium branches, see build-tools/strip-premium-loader.js).
    // No "Our Plugins" page: this plugin does not install or activate other plugins.
    displayOurPlugins: false,
    adminUrl,
    pluginUrl,
    googleFonts,
    keywordsLabel: "Alert Types",
    keywords: ["Success", "Info", "Warning", "Error", "Minimal", "Dismissible"],
    gettingStarted: {
      tabs: [
        {
          key: "gutenberg",
          label: __("Gutenberg", "alert-box-block"),
          icon: gutenbergIcon,
          steps: [
            { num: 1, title: __("Open the Block Editor", "alert-box-block"), body: __("Edit any post or page where you want to show an alert or notice.", "alert-box-block") },
            { num: 2, title: __("Insert the Alert Box", "alert-box-block"), body: __("Click <strong>+</strong> (Add block), search for <code>Alert Box</code>, and insert it.", "alert-box-block") },
            { num: 3, title: __("Customize Inline", "alert-box-block"), body: __("Set your message, pick a theme, and tune colors from the sidebar — every change previews live.", "alert-box-block") },
          ],
        },
        {
          key: "shortcode",
          label: __("Shortcode", "alert-box-block"),
          icon: shortcodeIcon,
          steps: [
            { num: 1, title: __("Create an Alert Box", "alert-box-block"), body: __("Go to <strong>Alert Box → Add New</strong> to build a reusable alert.", "alert-box-block"), link: { url: `${adminUrl}post-new.php?post_type=alert-box-block`, label: __("Add New", "alert-box-block") } },
            { num: 2, title: __("Configure & Publish", "alert-box-block"), body: __("Set your message, theme, and options, then <strong>Publish</strong>.", "alert-box-block") },
            { num: 3, title: __("Copy the Shortcode", "alert-box-block"), body: __("Copy it from the bar above the block, or the <strong>Shortcode</strong> column in <strong>All Alert Boxes</strong> (e.g. <code>[alert_box id=\"123\"]</code>).", "alert-box-block"), link: { url: `${adminUrl}edit.php?post_type=alert-box-block`, label: __("All Alert Boxes", "alert-box-block") } },
            { num: 4, title: __("Paste Anywhere", "alert-box-block"), body: __("Drop the shortcode into any post, page, widget, or page builder layout.", "alert-box-block") },
          ],
        },
        {
          key: "themes",
          label: __("Themes & Styling", "alert-box-block"),
          icon: customizeIcon,
          steps: [
            { num: 1, title: __("Pick a Theme", "alert-box-block"), body: __("Choose from built-in design themes to instantly restyle your alert with one click.", "alert-box-block") },
            { num: 2, title: __("Adjust the Design", "alert-box-block"), body: __("Fine-tune the icon, colors, typography, borders, and spacing to match your brand.", "alert-box-block") },
            { num: 3, title: __("Make It Dismissible", "alert-box-block"), body: __("Turn on <strong>Alert Dismissible?</strong> so visitors can close the alert.", "alert-box-block") },
          ],
        },
      ],
    },
    media: {
      logo: images.logo,
      // Animated illustration: add the block in Gutenberg, or paste the shortcode anywhere.
      thumbnail: `${pluginUrl}public/images/how-to-use.svg`,
      // video: "https://www.youtube.com/watch?v=milYZrqLJsE",
      // isYoutube: false,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      landing: allDemosUrl,
      docs: `https://wordpress.org/plugins/${slug}/#faq`,
      pricing: 'https://checkout.freemius.com/product/21427/plan/35743/?billing_cycle=lifetime',
    },
    freemius: {
      product_id: 21427,
      plan_id: 35743,
      public_key: "pk_4a04945b98334b4c69835596d74fc",
    },
    changelogsLimit: 5,
    changelogsReadMoreLabel: "View Full Changelog",
    changelogs: [
      {
        version: "2.2.2 - 13 December 26",
        type: "update",
        list: [
          "Added: Settings tab with an \"Allow Google Fonts\" switch. Google fonts load only when it is on; sites that already use a Google font in an alert have it turned on automatically, so nothing changes for them",
          "Fixed: inline code, strikethrough, highlight, subscript, superscript, keyboard text and inline images in alert messages now show on the live site",
          "Fixed: editor and dashboard styles no longer affect other plugins or the editor layout",
          "Fixed: Reset on the padding control restores the same padding as a new alert",
          "Fixed: icons in alerts made with 1.1.3 or earlier that use a custom font size no longer grow to fill the alert",
          "Fixed: the icon keeps its size next to a long message instead of shrinking on small screens",
          "Fixed: the old Tools → Alert Box Block address opens Help & Demos again on WordPress 7.2 and later",
          "Security: custom SVG icons can no longer carry page-wide CSS",
          "Improved: dashboard navigation and Getting Started steps can be translated",
        ],
      },
      {
        version: "2.2.1 - 10 December 26",
        type: "fix",
        list: [
          "Changed: the Pricing and Feature Comparison pages show plan details bundled with the plugin; the dashboard no longer contacts the bPlugins API, and Buy buttons open the checkout in a new tab",
          "Removed: the Demos tab (demos open in a new tab from the Blocks page), the Our Plugins page, and the Black Friday deal page and banner",
          "Security: content passed to a new page is filtered, and alert icons are sanitized before display",
          "Fixed: Font Awesome loads for older alerts inside Group or Columns blocks and in shortcodes",
          "Fixed: \"Start Now\" works when WordPress is installed in a subfolder",
          "Fixed: the Welcome page shows the overview and Getting Started side by side again",
          "Fixed: activating this plugin while Pro is active no longer deactivates Pro",
          "Updated: Font Awesome 7.3.1 and React Router 7.18.7",
        ],
      },
      {
        version: "2.2.0 - 6 December 26",
        type: "update",
        list: [
          "Changed: Alert Box Block is now fully free — every theme and setting in this plugin works without a licence",
          "Moved: the Pro blocks and Pro themes are now part of the separate Alert Box Block Pro plugin",
          "Added: \"More in Pro\" preview gallery (pictures and demo links) in the block toolbar and the dashboard",
          "Improved: alerts under Alert Box Block → Add New can hold other blocks too, and the shortcode shows them all",
          "Fixed: \"Requires at least\" header value",
        ],
      },
      {
        version: "2.1.1 - 2 December 26",
        type: "update",
        list: [
          "Added: Black Friday deal page (free sites only, while the sale runs) with live sale prices, a countdown and checkout with the coupon applied",
          "Added: Black Friday & Cyber Monday campaign banner and Plugins-page link, both opening the deal page; the sale runs until 7 December 2026",
          "Improved: Compatibility and performance optimizations for the latest WordPress version",
          "Refined: Admin dashboard UI and block settings controls for a smoother editing experience",
        ],
      },
      {
        version: "2.1.0 - 18 October 26",
        type: "update",
        list: [
          "New: Shortcode generator — build an alert once under Alert Box Block → Add New and place it anywhere with [alert_box id=\"N\"]",
          "New Pro blocks: Announcement Bar, Countdown Alert, Popup Alert, Toast Notifications and News Ticker — each with 7 themes",
          "New: Pro blocks can be used in shortcodes via the \"Alert Block\" picker",
          "New: enable or disable blocks from the dashboard Blocks page",
          "Updated: the dashboard now lives under Alert Box Block → Help & Demos for every user",
          "Performance: block editor scripts are ~25x smaller; the icon library loads only when needed",
        ],
      },
      {
        version: "2.0.2 - 23 June 26",
        type: "fix",
        list: [
          "Fixed a PHP warning on pages without a post object.",
          "Improved code standards compliance (prefixed functions, variables, hooks, and namespace).",
        ],
      },
      {
        version: "2.0.1 - 20 June 26",
        type: "fix",
        list: [
          "Added direct file access protection and nonce verification for improved security.",
          "Tested up to WordPress 7.0.",
          "Fixed dashboard demo layout icons.",
        ],
      },
      {
        version: "2.0.0 - 3 March 26",
        type: "update",
        list: ["11 Premium Themes Added", "New Dashboard Added"],
      },
      {
        version: "1.2.0 - 28 October 25",
        type: "update",
        list: ["Icon library updated to include additional icons."],
      },
      {
        version: "1.1.4 - 16 Apr 25",
        type: "update",
        list: ["Improve input text content."],
      },
      {
        version: "1.1.3 - 22 Mar 25",
        type: "fix",
        list: ["Fix anchor link issue."],
      },
      {
        version: "1.1.2",
        type: "fix",
        list: ["Fix <br> tag not loading."],
      },
      {
        version: " 1.1.1 ",
        type: "fix",
        list: ["Fix issue."],
      },
    ],
    startButton: {
      label: "Start Now",
      url: `${adminUrl}post-new.php?post_type=page&title=${encodeURIComponent('Alert Box Block')}&content=${encodeURIComponent('<!-- wp:abb/alert-box /-->')}&nonce=${encodeURIComponent(nonce)}`,
    },
  };
}

export const pricingInfo = {
  pluginId: 21427,
  planId: 35743,
  licenses: [1, 3, null],
  button: {
    label: "Buy Now ➜",
  },
  featured: {
    selected: 3, // choose from licenses item
  },
  // Alert Box Block Pro is sold as lifetime licences only
  cycles: ['lifetime'],
  hero: {
    description: __('Alert Box Block Pro is a separate plugin that adds 5 more blocks and 11 more themes. The same Pro features come with every licence; choose how many sites you need.', 'alert-box-block'),
  },
};

/*
 * Alert Box Block Pro plans, bundled so the Pricing and Feature Comparison pages request nothing.
 * Same shape as the Freemius product data (product 21427). Update the prices here when they change.
 */
const freeFeatures = [
  __('Alert Box block with 6 themes: General, Success, Info, Warning, Error and Minimal', 'alert-box-block'),
  __('Icon library, colors, typography, border and shadow settings', 'alert-box-block'),
  __('Dismissible alerts', 'alert-box-block'),
  __('Shortcode generator: [alert_box id="123"]', 'alert-box-block'),
];
const proOnlyFeatures = [
  __('11 more Alert Box themes: Alert, Error 2, Info URL, Info Bookmark, Info Basic, Admin Settings, Admin Info, Admin Permission, Admin Alert, File and Tip', 'alert-box-block'),
  __('Alert title, call-to-action button and file download', 'alert-box-block'),
  __('Announcement Bar block: inline or sticky bar with countdown, schedule and dismiss memory', 'alert-box-block'),
  __('Countdown Alert block: fixed-date or evergreen timers', 'alert-box-block'),
  __('Popup Alert block: delay, scroll, exit-intent or click triggers, with a copyable coupon code', 'alert-box-block'),
  __('Toast Notifications block: rotating social-proof toasts', 'alert-box-block'),
  __('News Ticker block: latest posts or custom headlines', 'alert-box-block'),
];
export const proProduct = {
  id: '21427',
  plans: [
    { id: '35742', name: 'free', title: 'Free', features: freeFeatures.map((title) => ({ title })) },
    {
      id: '35743',
      name: 'pro',
      title: 'Pro',
      pricing: [
        { licenses: 1, lifetime: 29 },
        { licenses: 3, lifetime: 79 },
        { licenses: null, lifetime: 199 },
      ],
      features: [...freeFeatures, ...proOnlyFeatures].map((title) => ({ title })),
    },
  ],
};

export const featureCompareInfo = {
  hero: {
    description: __('Alert Box Block Pro is a separate plugin. Everything in the free plugin stays free; Pro adds the blocks and themes below.', 'alert-box-block'),
  },
  ctaBanner: {
    title: __('Want the extra blocks and themes?', 'alert-box-block'),
    description: __('Alert Box Block Pro adds 5 more blocks and 11 more themes, with updates and priority support.', 'alert-box-block'),
  },
};
