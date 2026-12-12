<?php
/**
 * Registers the "Alert Box" custom post type used as a shortcode generator.
 *
 * A new post starts with one `abb/alert-box` block. The editor is not locked,
 * so other blocks can be added too (wordpress.org reviewers flag post types that
 * allow only the plugin's own block). Saving the post yields a reusable shortcode
 * ([alert_box id=N]) that renders its blocks anywhere — pages, widgets, classic
 * editor, page builders, etc.
 */

if ( ! defined( 'ABSPATH' ) ) { exit; }

if ( ! class_exists( 'AlertBoxBlock_PostType' ) ) {
	class AlertBoxBlock_PostType {
		const POST_TYPE = 'alert-box-block';

		public function __construct() {
			add_action( 'init', [ $this, 'registerPostType' ] );
		}

		public function registerPostType() {
			register_post_type( self::POST_TYPE, [
				'label'               => __( 'Alert Box', 'alert-box-block' ),
				'labels'              => [
					'name'          => __( 'Alert Boxes', 'alert-box-block' ),
					'singular_name' => __( 'Alert Box', 'alert-box-block' ),
					'add_new_item'  => __( 'Add New Alert Box', 'alert-box-block' ),
					'edit_item'     => __( 'Edit Alert Box', 'alert-box-block' ),
					'new_item'      => __( 'New Alert Box', 'alert-box-block' ),
					'all_items'     => __( 'All Alert Boxes', 'alert-box-block' ),
					'menu_name'     => __( 'Alert Box', 'alert-box-block' ),
				],
				'public'              => false,
				'show_ui'             => true,
				'show_in_menu'        => true,
				'show_in_rest'        => true,
				'exclude_from_search' => true,
				'publicly_queryable'  => false,
				'has_archive'         => false,
				'rewrite'             => false,
				'menu_icon'           => 'dashicons-warning',
				// No menu_position: core puts the menu in the next free slot after
				// Comments instead of claiming a core position (25 is Comments).
				'supports'            => [ 'title', 'editor', 'custom-fields' ],
				'template'            => [ [ 'abb/alert-box' ] ],
			] );
		}
	}
}
