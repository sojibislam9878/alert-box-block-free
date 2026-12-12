<?php
/**
 * [alert_box id=N] shortcode — renders a saved Alert Box CPT entry anywhere.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'AlertBoxBlock_ShortCode' ) ) {
	class AlertBoxBlock_ShortCode {
		// IDs of the alerts being rendered right now, so an alert that contains its
		// own shortcode (or two alerts that contain each other) cannot loop forever.
		private static $rendering = [];

		public function __construct() {
			add_shortcode( 'alert_box', [ $this, 'render' ] );
		}

		public function render( $atts ) {
			$atts = shortcode_atts( [ 'id' => 0 ], $atts, 'alert_box' );
			$pid  = absint( $atts['id'] );
			if ( ! $pid ) {
				return '';
			}

			$post = get_post( $pid );
			if ( ! $post || AlertBoxBlock_PostType::POST_TYPE !== $post->post_type ) {
				return '';
			}
			if ( post_password_required( $post ) ) {
				return get_the_password_form( $post );
			}

			$can_view = false;
			switch ( $post->post_status ) {
				case 'publish':
					$can_view = true;
					break;
				case 'private':
					$can_view = current_user_can( 'read_private_posts' );
					break;
				case 'draft':
				case 'pending':
				case 'future':
					$can_view = current_user_can( 'edit_post', $pid );
					break;
			}
			if ( ! $can_view ) {
				return '';
			}

			if ( isset( self::$rendering[ $pid ] ) ) {
				return '';
			}

			// All blocks of the post: the alert, plus anything else added in the editor
			// (the post type is not locked to one block). Shortcodes inside, e.g. in a
			// Shortcode block, are expanded the way post content expands them.
			self::$rendering[ $pid ] = true;
			$html = do_shortcode( do_blocks( $post->post_content ) );
			unset( self::$rendering[ $pid ] );

			return $html;
		}
	}
}
