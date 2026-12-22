<?php
/**
 * Plugin Name: つくばね幼稚園 Instagram写真
 * Description: 写真を管理画面から登録し、トップページ向けREST APIで公開します。
 * Version: 1.0.0
 * Requires at least: 5.8
 * Requires PHP: 7.4
 * Author: つくばね幼稚園
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('after_setup_theme', function () {
    add_theme_support('post-thumbnails');
});

add_action('init', function () {
    register_post_type('tukubane_instagram', [
        'labels' => [
            'name' => 'Instagram写真',
            'singular_name' => 'Instagram写真',
            'add_new' => '写真を追加',
            'add_new_item' => 'Instagram写真を追加',
            'edit_item' => 'Instagram写真を編集',
            'new_item' => '新しいInstagram写真',
            'view_item' => '写真を表示',
            'search_items' => '写真を検索',
            'not_found' => '写真が見つかりません。',
            'menu_name' => 'Instagram写真',
        ],
        'public' => true,
        'show_ui' => true,
        'show_in_rest' => true,
        'rest_base' => 'tukubane-instagram',
        'menu_icon' => 'dashicons-format-image',
        'supports' => ['title', 'thumbnail'],
        'has_archive' => false,
        'rewrite' => false,
        'exclude_from_search' => true,
    ]);
});
