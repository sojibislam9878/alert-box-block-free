<?php
/**
 * Plugin Name: Alert Box Block
 * Description: Provide contextual feedback messages with alert box block
 * Version: 2.2.2
 * Author: bPlugins
 * Author URI: https://profiles.wordpress.org/bplugins/
 * License: GPLv2 or later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain: alert-box-block
 * Requires at least: 6.5
 * Requires PHP: 7.1
 */

// ABS PATH
if ( ! defined( 'ABSPATH' ) ) { exit; }

// Both plugins can be active together. When Alert Box Block Pro is active, Pro provides
// everything this plugin does, so this copy loads nothing and the two never register the
// same block, post type or shortcode twice. The check runs on plugins_loaded, after every
// plugin file has loaded, so it works in any load order (e.g. this plugin network-active
// on multisite while Pro is active on one site). This plugin never turns Pro off, and it
// does not hand its file to Pro's licensing SDK either: the SDK would then run on this
// plugin's activation and switch off the "other version", which is Pro.
add_action( 'plugins_loaded', 'alertboxblock_free_load', 0 );

// Removes the plugin's only stored setting when the plugin is deleted.
register_uninstall_hook( __FILE__, 'alertboxblock_free_uninstall' );

function alertboxblock_free_uninstall() {
	delete_option( 'alertboxblock_google_fonts' );
}

function alertboxblock_free_load() {
	// Pro is loaded: alertboxblock_fs() and ABB_DIR_PATH are defined only by Pro.
	if ( function_exists( 'alertboxblock_fs' ) || defined( 'ABB_DIR_PATH' ) ) {
		return;
	}

	define( 'ALERTBOXBLOCK_VERSION', '2.2.2' );
	define( 'ALERTBOXBLOCK_DIR_URL', plugin_dir_url( __FILE__ ) );
	define( 'ALERTBOXBLOCK_DIR_PATH', plugin_dir_path( __FILE__ ) );

	// The freemius-lite SDK (opt-in usage data) is paused since 2.2.0: it is not
	// loaded and not shipped. To turn it back on, see RELEASE.md ("freemius-lite").

	// Admin URL of the "Help & Demos" dashboard, optionally on a tab (welcome, pricing, ...).
	// Named differently from Pro's alertboxblock_dashboard_url(): when Pro is activated
	// while this plugin runs, both files load in that request and must not collide.
	function alertboxblock_free_dashboard_url( $tab = 'welcome' ) {
		return admin_url( 'edit.php?post_type=alert-box-block&page=alert-box-block-dashboard#/' . $tab );
	}

	/**
	 * Whether an Alert Box block's attributes still use a Font Awesome icon class
	 * (alerts made before 1.1.4) instead of an inline SVG.
	 */
	function alertboxblock_free_uses_legacy_icon( $attrs ) {
		$icon = isset( $attrs['icon'] ) && is_array( $attrs['icon'] ) ? $attrs['icon'] : [];
		$svg  = isset( $icon['svg'] ) ? trim( (string) $icon['svg'] ) : '';
		return '' === $svg && ! empty( $icon['class'] );
	}

	if ( ! class_exists( 'AlertBoxBlock_Plugin' ) ) {
		class AlertBoxBlock_Plugin {
			public function __construct() {
				add_action( 'init', [ $this, 'onInit' ] );
				add_action( 'enqueue_block_assets', [ $this, 'enqueueBlockAssets' ] );
				add_action( 'enqueue_block_editor_assets', [ $this, 'enqueueBlockEditorAssets' ] );
				add_filter( 'default_title', [ $this, 'defaultTitle' ], 10, 2 );
				add_filter( 'default_content', [ $this, 'defaultContent' ], 10, 2 );
				add_filter( 'block_categories_all', [ $this, 'registerBlockCategory' ], 10, 2 );
			}

			/**
			 * Register the "Alert Box Blocks" category so the block groups under it
			 * in the inserter (block.json `"category": "alert-box-blocks"`).
			 */
			function registerBlockCategory( $categories, $context ) {
				foreach ( $categories as $cat ) {
					if ( isset( $cat['slug'] ) && 'alert-box-blocks' === $cat['slug'] ) {
						return $categories; // already registered
					}
				}
				return array_merge(
					[
						[
							'slug'  => 'alert-box-blocks',
							'title' => __( 'Alert Box Blocks', 'alert-box-block' ),
							'icon'  => null,
						],
					],
					$categories
				);
			}

			function defaultTitle( $title, $post ) {
				if ( 'page' !== $post->post_type
					|| ! isset( $_GET['nonce'] )
					|| ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_GET['nonce'] ) ), 'alertboxblock_create_page' ) ) {
					return $title;
				}
				if ( isset( $_GET['title'] ) ) {
					return sanitize_text_field( wp_unslash( $_GET['title'] ) );
				}
				return $title;
			}

			function defaultContent( $content, $post ) {
				if ( 'page' !== $post->post_type
					|| ! isset( $_GET['nonce'] )
					|| ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_GET['nonce'] ) ), 'alertboxblock_create_page' ) ) {
					return $content;
				}
				if ( isset( $_GET['content'] ) ) {
					// Block markup such as <!-- wp:abb/alert-box /-->: wp_kses_post() keeps HTML comments,
					// so the block delimiters survive.
					return wp_kses_post( wp_unslash( $_GET['content'] ) );
				}
				return $content;
			}

			/**
			 * Editor data for the block: where the bundled preview images live and
			 * where the "See Pro" links point.
			 */
			function enqueueBlockEditorAssets() {
				wp_add_inline_script(
					'abb-alert-box-editor-script',
					'window.alertboxblockEditor = ' . wp_json_encode( [
						'googleFonts' => AlertBoxBlock_GoogleFonts::scriptData(),
					'pricingUrl'  => current_user_can( 'manage_options' ) ? alertboxblock_free_dashboard_url( 'pricing' ) : 'https://checkout.freemius.com/product/21427/plan/35743/?billing_cycle=lifetime',
					] ) . ';',
					'before'
				);
			}

			function enqueueBlockAssets() {
				global $post;
				// $post is null in many contexts where this hook fires (archives, search,
				// 404, REST, the site editor, widget areas), so bail out when unavailable.
				// The front end is covered by render.php, which also sees alerts nested in other
				// blocks or added by the [alert_box] shortcode. This covers the editor preview only.
				if ( ! is_admin() || ! $post instanceof WP_Post ) {
					return;
				}
				if ( self::hasLegacyIcon( parse_blocks( $post->post_content ) ) ) {
					wp_enqueue_style( 'alertboxblock-font-awesome' );
				}
			}

			/**
			 * Whether any Alert Box block in the list, at any depth, still uses a Font Awesome
			 * icon class (alerts made before 1.1.4) instead of an inline SVG.
			 */
			private static function hasLegacyIcon( $blocks ) {
				foreach ( $blocks as $block ) {
					if ( 'abb/alert-box' === $block['blockName'] && alertboxblock_free_uses_legacy_icon( $block['attrs'] ) ) {
						return true;
					}
					if ( ! empty( $block['innerBlocks'] ) && self::hasLegacyIcon( $block['innerBlocks'] ) ) {
						return true;
					}
				}
				return false;
			}

			function onInit() {
				// Font Awesome is only for alerts made before 1.1.4, which store an icon class instead of an SVG.
				wp_register_style( 'alertboxblock-font-awesome', ALERTBOXBLOCK_DIR_URL . 'public/css/font-awesome.min.css', [], '7.3.1' );

				register_block_type( __DIR__ . '/build' );
			}
		}
		new AlertBoxBlock_Plugin();
	}

	add_filter( 'plugin_action_links_' . plugin_basename( __FILE__ ), function ( $links ) {
		if ( current_user_can( 'manage_options' ) ) {
			$links[] = '<a href="' . esc_url( alertboxblock_free_dashboard_url() ) . '" style="color:#FF7A00;font-weight:bold;">' . esc_html__( 'Help & Demos', 'alert-box-block' ) . '</a>';
		}
		return $links;
	} );

	// Shortcode generator: a CPT (starts with one Alert Box block) that outputs a
	// reusable [alert_box id=N] shortcode.
	require_once ALERTBOXBLOCK_DIR_PATH . 'includes/PostType.php';
	require_once ALERTBOXBLOCK_DIR_PATH . 'includes/ShortCode.php';
	require_once ALERTBOXBLOCK_DIR_PATH . 'includes/CustomColumn.php';
	require_once ALERTBOXBLOCK_DIR_PATH . 'includes/Enqueue.php';
	require_once ALERTBOXBLOCK_DIR_PATH . 'includes/Menu.php';
	require_once ALERTBOXBLOCK_DIR_PATH . 'includes/GoogleFonts.php';

	new AlertBoxBlock_PostType();
	new AlertBoxBlock_ShortCode();
	new AlertBoxBlock_CustomColumn();
	new AlertBoxBlock_Enqueue();
	new AlertBoxBlock_GoogleFonts();
}
