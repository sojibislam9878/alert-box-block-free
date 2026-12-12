<?php
if ( !defined( 'ABSPATH' ) ) { exit; }

if ( ! function_exists( 'alertboxblock_fs' ) ) {
  // Create a helper function for easy SDK access.
  function alertboxblock_fs() {
      global $alertboxblock_fs;

      if ( ! isset( $alertboxblock_fs ) ) {
          // Include Freemius SDK.
          require_once ALERTBOXBLOCK_DIR_PATH . '/vendor/freemius-lite/start.php';

          $alertboxblock_fs = alertboxblock_fs_lite_dynamic_init( array(
              'id'                  => '21427',
              'slug'                => 'alert-box-block',
              '__FILE__'            =>  ALERTBOXBLOCK_DIR_PATH .'plugin.php',
              'type'                => 'plugin',
              // Shown on the opt-in screen; bundled, so nothing loads from ps.w.org.
              'icon'                => ALERTBOXBLOCK_DIR_URL . 'public/images/icon.webp',
              'public_key'          => 'pk_4a04945b98334b4c69835596d74fc',
              'is_premium'          => false,
              'premium_suffix'      => 'Pro',
              'has_premium_version' => true,
              'has_addons'          => false,
              'has_paid_plans'      => true,
              'is_org_compliant'    => true,
              'has_affiliation'     => 'selected',
              'menu'                => array(
                  'slug'           => 'edit.php?post_type=alert-box-block',
                  'first-path'     => 'edit.php?post_type=alert-box-block&page=alert-box-block-dashboard#/welcome',
                  'support'        => false,
              ),
          ) );
      }

      return $alertboxblock_fs;
  }
  alertboxblock_fs();
  do_action( 'alertboxblock_fs_loaded' );
}