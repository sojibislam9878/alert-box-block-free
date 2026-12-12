<?php
if ( ! defined( 'ABSPATH' ) ) { exit; }
$alertboxblock_id = wp_unique_id( 'abbAlertBox-' );

// Alerts made before 1.1.4 show a Font Awesome icon class instead of an inline SVG.
if ( function_exists( 'alertboxblock_free_uses_legacy_icon' ) && alertboxblock_free_uses_legacy_icon( $attributes ) ) {
	wp_enqueue_style( 'alertboxblock-font-awesome' );
}
?>
<div
	<?php // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- get_block_wrapper_attributes() is properly escaped ?>
	<?php echo get_block_wrapper_attributes(); ?>
	id='<?php echo esc_attr( $alertboxblock_id ); ?>'
	data-attributes='<?php echo esc_attr( wp_json_encode( $attributes ) ); ?>'
></div>
