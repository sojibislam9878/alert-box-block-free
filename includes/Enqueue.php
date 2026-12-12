<?php
/**
 * Enqueues the admin assets for the Alert Box CPT edit/list screens
 * (the copy-to-clipboard shortcode helper + its styles).
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'AlertBoxBlock_Enqueue' ) ) {
	class AlertBoxBlock_Enqueue {
		public function __construct() {
			add_action( 'admin_enqueue_scripts', [ $this, 'enqueue' ] );
			add_action( 'enqueue_block_editor_assets', [ $this, 'enqueuePromo' ] );
		}

		/**
		 * Shortcode editor sidebar panel (alert-box-block post type): an
		 * informational "More in Pro" showcase — pictures and links only — for
		 * users who can install plugins.
		 */
		public function enqueuePromo() {
			$screen = function_exists( 'get_current_screen' ) ? get_current_screen() : null;
			if ( ! $screen || AlertBoxBlock_PostType::POST_TYPE !== $screen->post_type ) {
				return;
			}
			if ( ! current_user_can( 'activate_plugins' ) ) {
				return;
			}
			if ( ! apply_filters( 'alertboxblock_show_pro_promo', true ) ) {
				return;
			}

			$asset = $this->asset( 'admin-promo' );
			wp_enqueue_script( 'alertboxblock-admin-promo', ALERTBOXBLOCK_DIR_URL . 'build/admin-promo.js', $asset['dependencies'], $asset['version'], true );
			wp_enqueue_style( 'alertboxblock-admin-promo', ALERTBOXBLOCK_DIR_URL . 'build/admin-promo.css', [], $asset['version'] );
			wp_set_script_translations( 'alertboxblock-admin-promo', 'alert-box-block', ALERTBOXBLOCK_DIR_PATH . 'languages' );
			wp_add_inline_script(
				'alertboxblock-admin-promo',
				'window.alertboxblockPromo = ' . wp_json_encode( [
					'pricing'   => esc_url_raw( alertboxblock_free_dashboard_url( 'pricing' ) ),
				] ) . ';',
				'before'
			);
		}

		public function enqueue( $hook ) {
			global $typenow;
			if ( AlertBoxBlock_PostType::POST_TYPE !== $typenow ) {
				return;
			}

			$asset = $this->asset( 'admin-post' );
			wp_enqueue_script( 'alertboxblock-admin-post', ALERTBOXBLOCK_DIR_URL . 'build/admin-post.js', $asset['dependencies'], $asset['version'], true );
			wp_enqueue_style( 'alertboxblock-admin-post', ALERTBOXBLOCK_DIR_URL . 'build/admin-post.css', [], $asset['version'] );
			wp_set_script_translations( 'alertboxblock-admin-post', 'alert-box-block', ALERTBOXBLOCK_DIR_PATH . 'languages' );
		}

		/**
		 * Read a webpack-generated *.asset.php so script dependencies and the
		 * content-hash version stay in sync with the actual bundle.
		 */
		private function asset( $name ) {
			$file = ALERTBOXBLOCK_DIR_PATH . 'build/' . $name . '.asset.php';
			return file_exists( $file ) ? require $file : [ 'dependencies' => [], 'version' => ALERTBOXBLOCK_VERSION ];
		}
	}
}
