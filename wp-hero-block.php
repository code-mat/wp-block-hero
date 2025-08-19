<?php
/**
 * Plugin Name:       WP Hero Block
 * Description:       A custom Gutenberg block for creating a Hero section with image or video background.
 * Version:           1.0.0
 * Author:            code-mat
 * Text Domain:       wp-hero-block
 * Requires at least: 6.1
 * Requires PHP:      7.4
 * 
 * @package           create-block
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Registers the block using the metadata loaded from the `block.json` file.
 * Behind the scenes, it registers also all assets so they can be enqueued
 * through the block editor in the corresponding context.
 *
 * @see https://developer.wordpress.org/reference/functions/register_block_type/
 */
add_action( 'init', function () {
	register_block_type( __DIR__ . '/build' );
} );
