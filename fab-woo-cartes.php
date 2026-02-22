<?php
/**
 * Plugin Name: Fab Woo Cartes
 * Plugin URI: https://github.com/fab/fab-woo-cartes
 * Description: Bloc Gutenberg avancé pour afficher des produits WooCommerce sous forme de cartes personnalisables
 * Version: 1.0.0
 * Author: Fab
 * Author URI: https://fab.dev
 * Text Domain: fab-woo-cartes
 * Domain Path: /languages
 * Requires at least: 6.0
 * Requires PHP: 7.4
 * WC requires at least: 7.0
 * WC tested up to: 8.5
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 */

// Empêcher l'accès direct
if (!defined('ABSPATH')) {
    exit;
}

// Constantes du plugin
define('FAB_WOO_CARTES_VERSION', '1.0.0');
define('FAB_WOO_CARTES_PATH', plugin_dir_path(__FILE__));
define('FAB_WOO_CARTES_URL', plugin_dir_url(__FILE__));

/**
 * Vérifier les dépendances du plugin
 */
function fab_woo_cartes_check_dependencies() {
    if (!class_exists('WooCommerce')) {
        add_action('admin_notices', function() {
            ?>
            <div class="notice notice-error">
                <p>
                    <strong><?php esc_html_e('Fab Woo Cartes', 'fab-woo-cartes'); ?></strong>: 
                    <?php esc_html_e('Ce plugin nécessite WooCommerce pour fonctionner. Veuillez installer et activer WooCommerce.', 'fab-woo-cartes'); ?>
                </p>
            </div>
            <?php
        });
        return false;
    }
    return true;
}
add_action('admin_init', 'fab_woo_cartes_check_dependencies');

/**
 * Enregistrer le bloc Gutenberg
 */
function fab_woo_cartes_register_block() {
    // Vérifier que le dossier build existe
    $block_path = FAB_WOO_CARTES_PATH . 'build/blocks/fab-woo-cartes';
    
    if (!file_exists($block_path)) {
        add_action('admin_notices', function() {
            ?>
            <div class="notice notice-warning">
                <p>
                    <strong><?php esc_html_e('Fab Woo Cartes', 'fab-woo-cartes'); ?></strong>: 
                    <?php esc_html_e('Le dossier build est manquant. Exécutez "npm run build" dans le répertoire du plugin.', 'fab-woo-cartes'); ?>
                </p>
            </div>
            <?php
        });
        return;
    }
    
    // Enregistrer le bloc avec block.json
    register_block_type($block_path);
}
add_action('init', 'fab_woo_cartes_register_block');

/**
 * Enregistrer les catégories de blocs personnalisées
 */
function fab_woo_cartes_register_block_category($categories) {
    return array_merge(
        $categories,
        [
            [
                'slug'  => 'fab-woo-blocks',
                'title' => __('Fab Woo Blocks', 'fab-woo-cartes'),
                'icon'  => 'cart',
            ],
        ]
    );
}
add_filter('block_categories_all', 'fab_woo_cartes_register_block_category', 10, 1);

/**
 * Charger les traductions
 */
function fab_woo_cartes_load_textdomain() {
    load_plugin_textdomain(
        'fab-woo-cartes',
        false,
        dirname(plugin_basename(__FILE__)) . '/languages'
    );
}
add_action('plugins_loaded', 'fab_woo_cartes_load_textdomain');

/**
 * Enqueue les scripts frontend si nécessaire
 */
function fab_woo_cartes_enqueue_frontend_scripts() {
    // Vérifier si un bloc fab-woo-cartes est présent sur la page
    if (!has_block('fab-woo/fab-woo-cartes')) {
        return;
    }
    
    // Ajouter le nonce pour l'API WooCommerce Store
    wp_localize_script('fab-woo-cartes-view-script', 'fabWooCartes', [
        'nonce' => wp_create_nonce('wc_store_api'),
        'ajaxUrl' => admin_url('admin-ajax.php'),
    ]);
}
add_action('wp_enqueue_scripts', 'fab_woo_cartes_enqueue_frontend_scripts');

/**
 * Compatibilité High Performance Order Storage (HPOS) de WooCommerce
 */
function fab_woo_cartes_declare_hpos_compatibility() {
    if (class_exists(\Automattic\WooCommerce\Utilities\FeaturesUtil::class)) {
        \Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility(
            'custom_order_tables',
            __FILE__,
            true
        );
    }
}
add_action('before_woocommerce_init', 'fab_woo_cartes_declare_hpos_compatibility');

/**
 * Ajouter un lien vers les paramètres sur la page des plugins
 */
function fab_woo_cartes_plugin_action_links($links) {
    $settings_link = sprintf(
        '<a href="%s">%s</a>',
        admin_url('edit.php?post_type=page'),
        __('Créer une page', 'fab-woo-cartes')
    );
    array_unshift($links, $settings_link);
    return $links;
}
add_filter('plugin_action_links_' . plugin_basename(__FILE__), 'fab_woo_cartes_plugin_action_links');
