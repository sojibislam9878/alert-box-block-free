=== Alert Box Block ===
Contributors: bplugins, abuhayat, sojibislam9878
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, alert, alert box, alert box block, Gutenberg block
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 2.2.2
Requires PHP: 7.1
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Display notices/alerts on the page.

== Description ==

Create and display notices/alerts on the page using the Gutenberg block. it comes up with a few customizable options to design the alert box as you want. Improve the user experience of your website using this block plugin.


**[Demos](https://sectionswp.com/demo/alert-box-block-2/)**


= Features =
- **Fully Customizable**: Lots of options available to make the alert box as you want!
- **6 Themes**: General, Success, Info, Warning, Error and Minimal — switch with one click from the block toolbar.
- **Standard Preset**: Some preset alerts/notices are ready to use without any modification.
- **Icon Library**: Pick any icon for your alert from the built-in icon library.
- **Dismissible Alerts**: Let visitors close an alert with one click.
- **Shortcode Generator**: Build an alert once under **Alert Box → Add New** and place it anywhere with `[alert_box id="123"]` — posts, widgets, page builders or the classic editor.

Everything in this plugin is free and fully functional — there are no locked settings, trials or licence keys.

= Want more? Alert Box Block Pro =
[Alert Box Block Pro](https://checkout.freemius.com/product/21427/plan/35743/?billing_cycle=lifetime) is a **separate plugin** that adds more blocks and themes. None of its code is included in this free plugin.

**5 more blocks**

- **[Announcement Bar](https://sectionswp.com/demo/alert-box-block-announcement-bar/)**: Inline or sticky top/bottom bar with a countdown, start/end schedule, optional dismiss memory and device visibility.
- **[Countdown Alert](https://sectionswp.com/demo/alert-box-block-countdown-alert/)**: Fixed-date or evergreen (per visitor) timers in tiles, flip clock, rings and more.
- **[Popup Alert](https://sectionswp.com/demo/alert-box-block-popup-alert/)**: Delay, scroll, exit-intent or click triggers, coupon code with one-click copy, and center, slide-in, fullscreen or top-drop layouts.
- **[Toast Notifications](https://sectionswp.com/demo/alert-box-block-toast-notifications/)**: Rotating social-proof toasts in any screen corner, with avatars, ratings and verified badges.
- **[News Ticker](https://sectionswp.com/demo/alert-box-block-news-ticker/)**: Breaking-news ticker from your latest posts or custom headlines — marquee, slide, fade or typewriter.

**11 more Alert Box themes**

Alert, Error 2, Info URL, Info Bookmark, Info Basic, Admin Settings, Admin Info, Admin Permission, Admin Alert, File and Tip — with a title, a button link or a file download.

You can preview all of them from **More in Pro** in the block toolbar or **Alert Box → Help & Demos → Pro Features**.


= How to use =
- First, install the Alert Box Block plugin
- Add the Alert Box Block from the block category called "Alert Box Blocks" in the Gutenberg editor.
- You can change block settings from the right-side settings sidebar.
- Enjoy!

* For installation help click on Installation Tab


= Feedback =
- Did you like this plugin? Dislike it? Do you have a feature request? [Please share your feedback with us](mailto:support@bplugins.com 'Send feedback')


### Check out our other WordPress Plugins-

[**Html5 Video Player**](https://wordpress.org/plugins/html5-video-player/) – Display videos as single and playlist in multiple skins.

[**PDF Poster**](https://wordpress.org/plugins/pdf-poster/) – Display/Embed PDF files with different styles.

[**3D Viewer**](https://wordpress.org/plugins/3d-viewer/) – Embed 3D models and 3D products with interaction.



### Enjoying Alert Box Block?

Your support helps us improve and bring more useful blocks to the WordPress community!

👥 **[Join Our Facebook Community](https://www.facebook.com/groups/wordpress.gutenberg.block.community)**  
Connect with other users, share ideas, and get help.

⭐ **[Rate Alert Box Block on WordPress.org](https://wordpress.org/support/plugin/alert-box-block/reviews/#new-post)**  
Enjoying the plugin? Leave us a review. Your feedback means a lot!


== Installation ==

= From Gutenberg Editor: =
1. Go to the WordPress Block/Gutenberg Editor
2. Search For **Alert Box Block**
3. Click on the **Alert Box Block** to add the block

= Download & Upload: =
1. Download the **Alert Box Block** plugin (*.zip file*)
2. In your admin area, go to the Plugins menu and click on **Add New**
3. Click on **Upload Plugin** and choose the **`alert-box-block.zip`** file and click on **Install Now**
4. Activate the plugin and Enjoy!

= Manually: =
1. Download and upload the **Alert Box Block** plugin to the **`/wp-content/plugins/`** directory
2. Activate the plugin through the Plugins menu in WordPress

= From the source code: =
The full source code is on GitHub. To build and install the plugin from it, see **Source code** below.


== Frequently Asked Questions ==

= Is Alert Box Block free? =

Yes. Everything in this plugin is free and works without a licence. Alert Box Block Pro is a separate plugin that adds five more blocks (Announcement Bar, Countdown Alert, Popup Alert, Toast Notifications and News Ticker) and 11 more themes.

= I used a Pro theme or Pro block before 2.2.0. What happens now? =

Pro themes and Pro blocks are part of Alert Box Block Pro only. An alert saved with a Pro theme keeps its colors and is shown with the basic layout; choose one of the 6 themes to restyle it, or install Alert Box Block Pro to keep the Pro layout.

= Can I use an alert outside the block editor? =

Yes. Create it under **Alert Box → Add New**, publish it, and paste its shortcode (for example `[alert_box id="123"]`) anywhere shortcodes work.

= Does it work with any WordPress theme? =

Yes, it will work with any standard WordPress theme.

= Can I change block settings? =

Yes, you can change block settings from the Gutenberg block editor's right sidebar.

= How many times can I reuse a block? =

You can use unlimited times as you want.

= Where can I get support? =

You can post your questions on the [support forum here](https://wordpress.org/support/plugin/alert-box-block/)


== Screenshots ==

1. All Alerts
2. Without dismissible & Text center
3. Alert Settings


== Source code ==

To keep the download small, the plugin ships only the compiled JavaScript and CSS (the `build` folder). The full human-readable source code is public on GitHub:

* **Plugin source:** https://github.com/sojibislam9878/alert-box-block-free (every release has a tag; this release is `v2.2.2`). It holds the PHP files, the `src` folder (block, editor and dashboard code and styles), `package.json`, `package-lock.json`, `webpack.config.js` and the build helpers in `bin` and `build-tools`.
* **bpl-tools**, our shared open-source library for some editor controls and dashboard components: https://github.com/bPlugins/bpl-tools.git (this release was built from tag `v2.3.0`, commit ea94a1f9dfd0280557a178f4ee613d663de06062).

= Build and install from source =

You need Git, Node.js 18 or newer (with npm) and a WordPress site.

1. Open your site's `wp-content/plugins` folder (or any working folder) and clone both repositories side by side. The plugin folder must be named `alert-box-block`:
   `git clone --branch v2.2.2 https://github.com/sojibislam9878/alert-box-block-free.git alert-box-block`
   `git clone --branch v2.3.0 https://github.com/bPlugins/bpl-tools.git`
2. Install the packages and build:
   `cd alert-box-block`
   `npm ci`
   `npm run build`
   The compiled files are written to the `build` folder. bpl-tools needs no install of its own; it uses the packages installed in `alert-box-block`.
3. Install it in WordPress:
   * If you built inside `wp-content/plugins`, go to **Plugins** in your dashboard and activate **Alert Box Block**.
   * If you built somewhere else, run `npm run plugin-zip`. It creates `manual-deployment/alert-box-block.zip`; upload that file under **Plugins → Add New → Upload Plugin** and activate it.

To work on the code, run `npm run start` instead of `npm run build`: it rebuilds the plugin every time you save a file.

= Third-party libraries =

* Font Awesome Free 7.3.1 (icon font, only for alerts made before 1.1.4; the default alert icons are Font Awesome Free 7.3.1 SVGs): icons CC BY 4.0, fonts SIL OFL 1.1, code MIT. https://fontawesome.com/license/free
* Icon library: SVG icon data from Font Awesome Free (CC BY 4.0), Bootstrap Icons (MIT) and Lucide (ISC), as included in bpl-tools v2.3.0. No icon fonts or scripts from these sets are loaded.
* React Router 7.18.7 (MIT), compiled into the dashboard script, and Immer 11.2.14 (MIT), compiled into the block editor script.
* bpl-tools (GPL-2.0), see above.

== External services ==

By default this plugin does not contact any external service, on the front end or in the admin area. The only exception is Google Fonts, controlled by the "Allow Google Fonts" setting (see below, including when it is turned on automatically). Apart from that, nothing is loaded from another site unless a user clicks a link.

**Google Fonts (fonts.googleapis.com, fonts.gstatic.com)**
Off on new sites. It is used only while **Allow Google Fonts** is on (**Alert Box → Help & Demos → Settings**), and only for an alert whose **Typography** uses a Google font. That font is then loaded from Google by the visitor's browser (and by the block editor) wherever the alert is shown, so Google receives the visitor's IP address and browser details. With the default font nothing is loaded from Google. While the setting is off, nothing is loaded from Google either, and an alert set to a Google font uses that font only if it is already installed on the visitor's device (otherwise the font's style, for example sans-serif). The first time version 2.2.2 or later runs on a site where this setting has never been saved, it checks the site's alerts once: if an alert already uses a Google font (for example after updating from 2.2.1 or earlier, after deleting and reinstalling the plugin, after switching from Alert Box Block Pro, or after importing content), the setting is turned on so those alerts keep their look. Otherwise it stays off until an administrator turns it on. An administrator can turn it off at any time.
Terms of service: https://developers.google.com/terms — Privacy policy: https://policies.google.com/privacy

**Freemius checkout (checkout.freemius.com)**
Opens in a new tab only when a user clicks a "Buy" button on the dashboard's Pricing or Feature Comparison page (administrators; these pages use plan details bundled with the plugin and request nothing themselves) or an "Alert Box Block Pro" link in the block editor (anyone who can edit posts), to buy Alert Box Block Pro. Freemius receives the plan, the licence count, any coupon code, the browser's IP address and user agent, and the details the buyer enters in the checkout.
Terms of service: https://freemius.com/terms/ — Privacy policy: https://freemius.com/privacy/

== Upgrade Notice ==

= 2.2.2 =
Google fonts in alerts now load only when "Allow Google Fonts" is on (Alert Box → Help & Demos → Settings). It is turned on for you if an alert already uses a Google font. Formatted text in alert messages now shows on the live site.

= 2.2.1 =
The dashboard no longer contacts the bPlugins API or frames demo pages; the Our Plugins page and the Black Friday deal page and banner are removed. Security and compatibility fixes.

= 2.2.0 =
Alert Box Block is now fully free. Pro blocks and Pro themes now come only with the separate Alert Box Block Pro plugin; alerts saved with a Pro theme are shown with the basic layout.

= 2.1.0 =
Adds a shortcode generator, a block manager and five new Pro blocks. The dashboard moved to Alert Box Block → Help & Demos.


== Changelog ==

= 2.2.2 - 13 December 2026 =
* Added: Settings tab under Alert Box → Help & Demos with an "Allow Google Fonts" switch. Google fonts chosen in an alert's Typography load only while it is on. New sites start with it off; sites that already have an alert with a Google font get it turned on once, so nothing changes for them.
* Fixed: Inline code, strikethrough, highlight, subscript, superscript, keyboard text and inline images in alert messages were removed on the live site (they showed only in the editor). They now show everywhere.
* Fixed: The block's editor and dashboard styles no longer affect other plugins or the editor layout.
* Fixed: Reset on the padding control restores the same padding as a new alert.
* Fixed: Icons in alerts made with version 1.1.3 or earlier that use a custom font size no longer grow to fill the alert.
* Fixed: An alert's icon keeps its size next to a long message instead of shrinking on small screens.
* Fixed: The old Tools → Alert Box Block address opens Help & Demos again on WordPress 7.2 and later.
* Security: Custom SVG icons can no longer carry style rules that affect the rest of the page.
* Improved: The dashboard navigation and Getting Started steps can be translated.

= 2.2.1 - 10 December 2026 =
* Changed: The Pricing and Feature Comparison pages show plan details bundled with the plugin; they no longer contact the bPlugins API, and Buy buttons open the Freemius checkout in a new tab instead of loading its script.
* Removed: The Demos tab, which showed demo pages in a frame. Live demos open in a new tab from the Blocks page.
* Removed: The Our Plugins page, which could install and activate other plugins.
* Removed: The Black Friday deal page, campaign banner and Plugins-page link (the sale ended on 7 December 2026).
* Security: Content passed to a new page from the dashboard's "Start Now" button is filtered with wp_kses_post().
* Security: Alert icons (SVG) are sanitized before they are displayed.
* Fixed: Font Awesome now loads for alerts made before 1.1.4 that sit inside Group or Columns blocks or are shown by the [alert_box] shortcode.
* Fixed: "Start Now" works when WordPress is installed in a subfolder.
* Fixed: The dashicons font rule no longer affects icons outside the alert.
* Fixed: The dashboard Welcome page shows the overview and Getting Started side by side again (its layout styles were missing).
* Fixed: Activating this plugin while Alert Box Block Pro is active no longer deactivates Pro. Both can stay active; this plugin stays idle while Pro is loaded, in any load order.
* Changed: Script, style, nonce and JavaScript names use the alertboxblock prefix.
* Changed: Licence is GPLv2 or later in the plugin header and the readme.
* Updated: Font Awesome Free (7.3.1) and React Router (7.18.7) to their latest versions.
* Removed: Unused files and stale translation files.
* Docs: Updated the external services section and added a third-party libraries list. The source code is now published on GitHub (see Source code) instead of inside the plugin, which keeps the download smaller.

= 2.2.0 - 6 December 2026 =
* Changed: Alert Box Block is now fully free — every theme and setting in this plugin works without a licence.
* Moved: The Pro blocks and the 11 Pro themes are now part of the separate Alert Box Block Pro plugin. This plugin no longer includes any of their code or a licence check.
* Removed: The dashboard Blocks manager and License Activation page.
* Removed: The optional usage-data opt-in, with its Opt In screen and the Account, Affiliation and Contact Us menu items. The plugin sends no usage data.
* Added: "More in Pro" preview gallery (pictures and demo links only) in the block toolbar and a Pro Features page in the dashboard.
* Improved: Alerts made under Alert Box Block → Add New are no longer locked to one block: add any other blocks next to the alert, and the shortcode shows them all.
* Added: The plugin's human-readable source code (src) and build steps are included; see the Source code section.
* Improved: Alerts saved with a theme this plugin does not include fall back to the basic layout instead of a locked overlay.
* Updated: Font Awesome 6.4.2 to 6.7.2 (used only for alert icons made before version 1.1.4).
* Fixed: "Requires at least" value in the plugin header and readme.
* Docs: Documented every external service in the readme.

= 2.1.1 - 2 December 2026 =
* Added: Black Friday deal page under Alert Box Block (free sites only, while the sale runs) with live sale prices, a countdown and checkout with the coupon applied.
* Added: Black Friday & Cyber Monday campaign banner and Plugins-page link, both opening the deal page; the sale runs until 7 December 2026.
* Added: External services section in the readme.
* Improved: Compatibility and performance optimizations for the latest WordPress release.
* Refined: Admin dashboard UI and block settings controls for a smoother editing experience.
* Tweak: Minor styling and asset loading improvements.

= 2.1.0 - 18 October 26 =
* New: Shortcode generator — build an alert under Alert Box Block → Add New and use it anywhere with [alert_box id="123"].
* New Pro blocks: Announcement Bar, Countdown Alert, Popup Alert, Toast Notifications and News Ticker — each with 7 themes.
* New: Pro blocks can be used in shortcodes via the "Alert Block" picker.
* New: enable or disable blocks from the dashboard Blocks page.
* New: "Alert Box Blocks" category in the block inserter.
* Updated: the dashboard now lives under Alert Box Block → Help & Demos for every user.
* Performance: block editor scripts are much smaller; the icon library loads only when needed.

= 2.0.2 - 23 June 26 =
* Fixed a PHP warning ("Attempt to read property post_content on null") on pages without a post object.
* Improved code standards compliance (prefixed functions, variables, hooks, and namespace).

= 2.0.1 - 20 June 26 =
* Added direct file access protection and nonce verification for improved security.
* Tested up to WordPress 7.0.
* Fixed dashboard demo layout icons.

= 2.0.0 - 3 March 26 =
* 11 Premium Theme Added.
* New Dashboard Added.

= 1.2.0 - 28 October 25 =
* Icon library updated to include additional icons.

= 1.1.4 - 16 Apr 25 =
* Improve input text content.

= 1.1.3 - 22 Mar 25 =
* Fix anchor link issue.

= 1.1.2 =
* Fix <br> tag not loading.

= 1.1.1 =
* Fix issue.

= 1.1.0 =
* Update Icon Library.

= 1.0.9 =
* Performance improvements

= 1.0.8 =
* Add minimal type

= 1.0.7 =
* Add translate feature

= 1.0.6 =
* Fix HTML Render

= 1.0.5 =
* Reduce PHP Code
* Performance Improvement

= 1.0.4 =
* Reduce PHP Code

= 1.0.3 =
* Performance upgrade

= 1.0.2 =
* Performance upgrade

= 1.0.1 =
* Update theme

= 1.0.0 =
* Initial Release.