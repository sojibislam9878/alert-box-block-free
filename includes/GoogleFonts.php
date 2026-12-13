<?php
/**
 * "Allow Google Fonts" setting.
 *
 * An alert whose Typography uses a Google font loads that font from fonts.googleapis.com,
 * only while this setting is on (Alert Box → Help & Demos → Settings). New sites start with
 * it off; only an administrator can turn it on.
 *
 * Sites that already had alerts with a Google font before 2.2.2 keep their look: the first
 * time this version runs, it turns the setting on automatically, once, only if such an alert
 * exists (see migrate()). The readme's External services section says so.
 * An administrator can turn it off at any time.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'AlertBoxBlock_GoogleFonts' ) ) {
	class AlertBoxBlock_GoogleFonts {
		const OPTION = 'alertboxblock_google_fonts';

		public function __construct() {
			add_action( 'init', [ $this, 'register' ] );
			add_action( 'init', [ $this, 'migrate' ], 20 );
			add_action( 'init', [ $this, 'passToViewScript' ], 30 );
		}

		public static function enabled() {
			return (bool) get_option( self::OPTION, false );
		}

		/**
		 * Editor and front-end scripts read this (window.alertboxblockGoogleFonts).
		 * settingsUrl is only given to users who can change the setting.
		 */
		public static function scriptData() {
			return [
				'enabled'     => self::enabled(),
				'settingsUrl' => current_user_can( 'manage_options' ) ? alertboxblock_free_dashboard_url( 'settings' ) : '',
			];
		}

		public function register() {
			register_setting( 'alertboxblock', self::OPTION, [
				'type'              => 'boolean',
				'description'       => __( 'Load the Google fonts chosen in Alert Box typography.', 'alert-box-block' ),
				'default'           => false,
				'sanitize_callback' => 'rest_sanitize_boolean',
				'show_in_rest'      => true,
			] );
		}

		/**
		 * Runs once, when the option does not exist yet: on a new site, or the first time
		 * 2.2.2+ runs on a site updated from an older version. Turns the setting on only when
		 * an Alert Box already uses a Google font, so updating never changes how a site looks.
		 */
		public function migrate() {
			if ( null !== get_option( self::OPTION, null ) ) {
				return;
			}
			add_option( self::OPTION, self::siteUsesGoogleFont() ? '1' : '0' );
		}

		private static function siteUsesGoogleFont() {
			global $wpdb;

			// phpcs:ignore WordPress.DB.DirectDatabaseQuery.DirectQuery, WordPress.DB.DirectDatabaseQuery.NoCaching -- one-time check, the result is stored in an option.
			$contents = $wpdb->get_col( $wpdb->prepare(
				"SELECT post_content FROM {$wpdb->posts} WHERE post_status NOT IN ( 'trash', 'auto-draft', 'inherit' ) AND post_content LIKE %s AND post_content LIKE %s LIMIT 500",
				'%' . $wpdb->esc_like( 'wp:abb/alert-box' ) . '%',
				'%' . $wpdb->esc_like( '"fontFamily"' ) . '%'
			) );

			// Block widgets are stored in an option, not in posts.
			$widgets = get_option( 'widget_block', [] );
			if ( is_array( $widgets ) ) {
				foreach ( $widgets as $widget ) {
					if ( is_array( $widget ) && ! empty( $widget['content'] ) && is_string( $widget['content'] ) ) {
						$contents[] = $widget['content'];
					}
				}
			}

			foreach ( $contents as $content ) {
				if ( false !== strpos( $content, 'wp:abb/alert-box' ) && self::blocksUseGoogleFont( parse_blocks( $content ) ) ) {
					return true;
				}
			}
			return false;
		}

		private static function blocksUseGoogleFont( $blocks ) {
			foreach ( $blocks as $block ) {
				if ( 'abb/alert-box' === $block['blockName'] && self::attrsUseGoogleFont( $block['attrs'] ) ) {
					return true;
				}
				if ( ! empty( $block['innerBlocks'] ) && self::blocksUseGoogleFont( $block['innerBlocks'] ) ) {
					return true;
				}
			}
			return false;
		}

		// Same test as bpl-tools getTypoCSS(): a family other than "Default", with "Load Google Font" on.
		private static function attrsUseGoogleFont( $attrs ) {
			$typo   = isset( $attrs['typography'] ) && is_array( $attrs['typography'] ) ? $attrs['typography'] : [];
			$family = isset( $typo['fontFamily'] ) ? trim( (string) $typo['fontFamily'] ) : '';
			$upload = ! isset( $typo['isUploadFont'] ) || false !== $typo['isUploadFont'];
			return '' !== $family && 'Default' !== $family && $upload;
		}

		/**
		 * The front-end view script needs the setting too. It is printed only on pages where
		 * the script loads (an alert is shown), right before it.
		 */
		public function passToViewScript() {
			$handle = generate_block_asset_handle( 'abb/alert-box', 'viewScript' );
			wp_add_inline_script(
				$handle,
				'window.alertboxblockGoogleFonts = ' . wp_json_encode( [ 'enabled' => self::enabled() ] ) . ';',
				'before'
			);
		}
	}
}
