<?php

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'AlertBoxBlock_Menu' ) ) {
	class AlertBoxBlock_Menu {
		const PAGE_SLUG = 'alert-box-block-dashboard';

		public function __construct() {
			add_action( 'admin_menu', [ $this, 'adminMenu' ] );
			add_action( 'admin_init', [ $this, 'redirectLegacyPage' ] );
			// The old page is no longer registered, so core rejects it before admin_init:
			// WordPress 7.2+ with a 404 (wp_admin_page_not_found), older versions with a 403.
			add_action( 'wp_admin_page_not_found', [ $this, 'redirectLegacyPage' ] );
			add_action( 'admin_page_access_denied', [ $this, 'redirectLegacyPage' ] );
			add_action( 'admin_enqueue_scripts', [ $this, 'adminEnqueueScripts' ] );
		}

		public function adminMenu() {
			// "Help & Demos" submenu under the Alert Box CPT menu.
			add_submenu_page(
				'edit.php?post_type=' . AlertBoxBlock_PostType::POST_TYPE,
				__( 'Help & Demos - bPlugins', 'alert-box-block' ),
				__( 'Help & Demos', 'alert-box-block' ),
				'manage_options',
				self::PAGE_SLUG,
				[ $this, 'renderDashboardPage' ]
			);
		}

		// Before 2.1.0 the dashboard lived at Tools → Alert Box Block; send old bookmarks to the new page.
		public function redirectLegacyPage() {
			global $pagenow;
			// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- read-only redirect, no state change.
			$page = isset( $_GET['page'] ) ? sanitize_key( wp_unslash( $_GET['page'] ) ) : '';
			if ( 'tools.php' === $pagenow && 'alert-box-block' === $page ) {
				wp_safe_redirect( alertboxblock_free_dashboard_url() );
				exit;
			}
		}

		public function renderDashboardPage() {
			?>
			<div
				id='abbDashboard'
				data-info='<?php echo esc_attr( wp_json_encode( [
					'version'   => ALERTBOXBLOCK_VERSION,
					'nonce'     => wp_create_nonce( 'alertboxblock_create_page' ),
					'adminUrl'  => admin_url(),
					'pluginUrl'   => ALERTBOXBLOCK_DIR_URL,
					'googleFonts' => AlertBoxBlock_GoogleFonts::enabled(),
				] ) ); ?>'
			></div>
			<?php
		}

		function adminEnqueueScripts( $hook ) {
			if ( false !== strpos( $hook, self::PAGE_SLUG ) ) {
				// Build hash as version so browsers never keep a stale dashboard after an update.
				$asset = file_exists( ALERTBOXBLOCK_DIR_PATH . 'build/admin-dashboard.asset.php' ) ? include ALERTBOXBLOCK_DIR_PATH . 'build/admin-dashboard.asset.php' : [];
				$ver   = isset( $asset['version'] ) ? $asset['version'] : ALERTBOXBLOCK_VERSION;
				$deps  = array_unique( array_merge( isset( $asset['dependencies'] ) ? $asset['dependencies'] : [ 'react', 'react-dom' ], [ 'wp-util' ] ) );
				wp_enqueue_style( 'alertboxblock-admin-dashboard', ALERTBOXBLOCK_DIR_URL . 'build/admin-dashboard.css', [], $ver );
				wp_enqueue_script( 'alertboxblock-admin-dashboard', ALERTBOXBLOCK_DIR_URL . 'build/admin-dashboard.js', $deps, $ver, true );
				wp_set_script_translations( 'alertboxblock-admin-dashboard', 'alert-box-block', ALERTBOXBLOCK_DIR_PATH . 'languages' );
			}
		}
	}
	new AlertBoxBlock_Menu();
}
