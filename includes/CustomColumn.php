<?php
/**
 * Adds a copy-to-clipboard "Shortcode" column to the Alert Box CPT list table.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'AlertBoxBlock_CustomColumn' ) ) {
	class AlertBoxBlock_CustomColumn {
		public function __construct() {
			$pt = AlertBoxBlock_PostType::POST_TYPE;
			add_filter( "manage_{$pt}_posts_columns", [ $this, 'columns' ] );
			add_action( "manage_{$pt}_posts_custom_column", [ $this, 'renderColumn' ], 10, 2 );
		}

		public function columns( $columns ) {
			unset( $columns['date'] );
			$columns['shortcode'] = __( 'Shortcode', 'alert-box-block' );
			$columns['date']      = __( 'Date', 'alert-box-block' );
			return $columns;
		}

		public function renderColumn( $column_name, $post_id ) {
			if ( 'shortcode' !== $column_name ) {
				return;
			}

			$shortcode = sprintf( '[alert_box id=%d]', $post_id );
			printf(
				'<div class="bPlAdminShortcode" id="bPlAdminShortcode-%1$s">
					<input value="%2$s" onclick="alertboxblockCopyShortcode(\'%3$s\')" readonly>
					<span class="tooltip">%4$s</span>
				</div>',
				esc_attr( $post_id ),
				esc_attr( $shortcode ),
				esc_js( $post_id ),
				esc_html__( 'Copy To Clipboard', 'alert-box-block' )
			);
		}
	}
}
