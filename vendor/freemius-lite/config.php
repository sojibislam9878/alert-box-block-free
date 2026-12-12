<?php

if (! defined('ABSPATH')) {
    exit;
}

if (! defined('ALERTBOXBLOCK_FS_LITE_SLUG')) {
    define('ALERTBOXBLOCK_FS_LITE_SLUG', 'bblocksdk');
}

if (! defined('ALERTBOXBLOCK_FS_LITE_VERSION')) {
    define('ALERTBOXBLOCK_FS_LITE_VERSION', time());
}

if (! defined('ALERTBOXBLOCK_FS_LITE_DIR')) {
    define('ALERTBOXBLOCK_FS_LITE_DIR', plugin_dir_path(__FILE__));
}
