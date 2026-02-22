<?php
/**
 * Fab Woo Cartes - Rendu Frontend (render.php)
 * 
 * Variables disponibles:
 * @var array    $attributes Les attributs du bloc
 * @var string   $content    Le contenu du bloc (vide pour les blocs dynamiques)
 * @var WP_Block $block      L'instance du bloc
 */

if (!defined('ABSPATH')) {
    exit;
}

// Vérifier WooCommerce
if (!function_exists('wc_get_product')) {
    echo '<p class="fab-woo-error">' . esc_html__('WooCommerce est requis pour afficher ce bloc.', 'fab-woo-cartes') . '</p>';
    return;
}

// Extraire les attributs avec valeurs par défaut
$conteneur = isset($attributes['conteneurGeneral']) ? $attributes['conteneurGeneral'] : [];
$carte = isset($attributes['carte']) ? $attributes['carte'] : [];
$section_image = isset($attributes['sectionImage']) ? $attributes['sectionImage'] : [];
$section_titre = isset($attributes['sectionTitre']) ? $attributes['sectionTitre'] : [];
$section_description = isset($attributes['sectionDescription']) ? $attributes['sectionDescription'] : [];
$section_prix = isset($attributes['sectionPrix']) ? $attributes['sectionPrix'] : [];
$section_bouton = isset($attributes['sectionBouton']) ? $attributes['sectionBouton'] : [];

// Paramètres de requête
$produits_max = isset($conteneur['base']['produitsMax']) ? intval($conteneur['base']['produitsMax']) : 12;
$categorie_id = isset($conteneur['base']['categorieId']) ? intval($conteneur['base']['categorieId']) : 0;
$source = isset($conteneur['base']['produitsSource']) ? $conteneur['base']['produitsSource'] : 'tous';

// Construire la requête WP_Query
$args = [
    'post_type' => 'product',
    'posts_per_page' => $produits_max,
    'post_status' => 'publish',
];

// Filtre par catégorie
if ($categorie_id > 0) {
    $args['tax_query'] = [
        [
            'taxonomy' => 'product_cat',
            'field' => 'term_id',
            'terms' => $categorie_id,
        ],
    ];
}

// Filtre par source
switch ($source) {
    case 'en_promo':
        $args['meta_query'] = [
            [
                'key' => '_sale_price',
                'value' => '',
                'compare' => '!=',
            ],
        ];
        break;
    case 'populaires':
        $args['meta_key'] = 'total_sales';
        $args['orderby'] = 'meta_value_num';
        $args['order'] = 'DESC';
        break;
    case 'recents':
        $args['orderby'] = 'date';
        $args['order'] = 'DESC';
        break;
}

// Tri personnalisé
if (!empty($conteneur['tri']['actif'])) {
    $tri_type = $conteneur['tri']['type'] ?? 'date-desc';
    switch ($tri_type) {
        case 'prix-asc':
            $args['meta_key'] = '_price';
            $args['orderby'] = 'meta_value_num';
            $args['order'] = 'ASC';
            break;
        case 'prix-desc':
            $args['meta_key'] = '_price';
            $args['orderby'] = 'meta_value_num';
            $args['order'] = 'DESC';
            break;
        case 'nom-asc':
            $args['orderby'] = 'title';
            $args['order'] = 'ASC';
            break;
        case 'nom-desc':
            $args['orderby'] = 'title';
            $args['order'] = 'DESC';
            break;
    }
}

$query = new WP_Query($args);

if (!$query->have_posts()) {
    echo '<p class="fab-woo-empty">' . esc_html__('Aucun produit trouvé.', 'fab-woo-cartes') . '</p>';
    return;
}

// Styles du conteneur
$container_width = $conteneur['dimensions']['largeur'] ?? '100%';
$container_height = $conteneur['dimensions']['hauteur'] ?? 'auto';
$container_bg = $conteneur['styles']['backgroundColor'] ?? '#f8f9fa';
$container_padding = $conteneur['marges']['padding'] ?? [20, 20, 20, 20];
$container_gap = $conteneur['marges']['gap'] ?? 20;
$container_radius = $conteneur['styles']['bordureRadius'] ?? 0;
$container_border_active = $conteneur['styles']['bordureActive'] ?? false;

$container_style = sprintf(
    'width:%s;min-height:%s;background-color:%s;padding:%dpx %dpx %dpx %dpx;gap:%dpx;display:flex;flex-wrap:wrap;justify-content:center;align-items:stretch;',
    esc_attr($container_width),
    esc_attr($container_height),
    esc_attr($container_bg),
    intval($container_padding[0]),
    intval($container_padding[1]),
    intval($container_padding[2]),
    intval($container_padding[3]),
    intval($container_gap)
);

if ($container_border_active) {
    $container_style .= sprintf(
        'border:%dpx %s %s;border-radius:%dpx;',
        intval($conteneur['styles']['bordureEpaisseur'] ?? 1),
        esc_attr($conteneur['styles']['bordureType'] ?? 'solid'),
        esc_attr($conteneur['styles']['bordureCouleur'] ?? '#e0e0e0'),
        intval($container_radius)
    );
}

// Styles de la carte
$card_width = $carte['dimensions']['largeur'] ?? 300;
$card_height = $carte['dimensions']['hauteur'] ?? 450;
$card_bg = $carte['styles']['backgroundColor'] ?? '#ffffff';
$card_radius = $carte['styles']['bordureRadius'] ?? 12;
$card_padding = $carte['marges']['padding'] ?? [15, 15, 15, 15];
$card_animation = $carte['animation']['type'] ?? 'scale';
$card_animation_trigger = $carte['animation']['declencheur'] ?? 'hover';

$card_style_base = sprintf(
    'width:%dpx;min-height:%dpx;background-color:%s;border-radius:%dpx;padding:%dpx %dpx %dpx %dpx;display:flex;flex-direction:column;overflow:hidden;transition:all 0.3s ease;',
    intval($card_width),
    intval($card_height),
    esc_attr($card_bg),
    intval($card_radius),
    intval($card_padding[0]),
    intval($card_padding[1]),
    intval($card_padding[2]),
    intval($card_padding[3])
);

// Bordure de la carte
$card_style_base .= sprintf(
    'border:%dpx %s %s;',
    intval($carte['styles']['bordureEpaisseur'] ?? 1),
    esc_attr($carte['styles']['bordureType'] ?? 'solid'),
    esc_attr($carte['styles']['bordureCouleur'] ?? '#e0e0e0')
);

// Ombre de la carte
if (!empty($carte['styles']['ombreActive'])) {
    $card_style_base .= sprintf(
        'box-shadow:%dpx %dpx %dpx %dpx %s;',
        intval($carte['styles']['ombreX'] ?? 0),
        intval($carte['styles']['ombreY'] ?? 4),
        intval($carte['styles']['ombreBlur'] ?? 10),
        intval($carte['styles']['ombreSpread'] ?? 0),
        esc_attr($carte['styles']['ombreCouleur'] ?? 'rgba(0,0,0,0.1)')
    );
}

// Wrapper attributes
$wrapper_attributes = get_block_wrapper_attributes([
    'class' => 'fab-woo-cartes-wrapper',
]);

?>
<div <?php echo $wrapper_attributes; ?>>
    <div class="fab-woo-container" style="<?php echo esc_attr($container_style); ?>">
        <?php while ($query->have_posts()) : $query->the_post();
            $product = wc_get_product(get_the_ID());
            if (!$product) continue;
            
            $product_id = $product->get_id();
            $is_on_sale = $product->is_on_sale();
            $is_variable = $product->is_type('variable');
            $product_link = get_permalink($product_id);
            
            // Calcul du pourcentage de réduction
            $discount_percent = 0;
            if ($is_on_sale && $product->get_regular_price() > 0) {
                $regular = floatval($product->get_regular_price());
                $sale = floatval($product->get_sale_price());
                if ($regular > 0) {
                    $discount_percent = round((($regular - $sale) / $regular) * 100);
                }
            }
        ?>
        <div class="fab-product-card" 
             style="<?php echo esc_attr($card_style_base); ?>"
             data-product-id="<?php echo esc_attr($product_id); ?>"
             data-animation="<?php echo esc_attr($card_animation); ?>"
             data-animation-trigger="<?php echo esc_attr($card_animation_trigger); ?>">
            
            <?php // Badge promo
            if ($is_on_sale && !empty($carte['badges']['badgeDefaut']['actif'])) :
                $badge = $carte['badges']['badgeDefaut'];
                $badge_position = $badge['position'] ?? 'top-left';
                $badge_bg = $badge['bgColor'] ?? '#e53935';
                $badge_color = $badge['textColor'] ?? '#ffffff';
                $badge_text = $badge['libelle'] ?? 'PROMO';
                
                if (!empty($badge['afficherTaux']) && $discount_percent > 0) {
                    $badge_text = '-' . $discount_percent . '%';
                }
                
                $badge_style = sprintf(
                    'position:absolute;%s;background-color:%s;color:%s;padding:4px 10px;font-size:12px;font-weight:bold;border-radius:4px;z-index:10;',
                    ($badge_position === 'top-left' ? 'top:10px;left:10px;' : 
                     ($badge_position === 'top-right' ? 'top:10px;right:10px;' :
                     ($badge_position === 'bottom-left' ? 'bottom:10px;left:10px;' : 'bottom:10px;right:10px;'))),
                    esc_attr($badge_bg),
                    esc_attr($badge_color)
                );
            ?>
            <span class="fab-badge-promo" style="<?php echo esc_attr($badge_style); ?>">
                <?php echo esc_html($badge_text); ?>
            </span>
            <?php endif; ?>
            
            <?php // Section Image
            $image_height = $section_image['dimensions']['hauteur'] ?? 200;
            $image_radius = $section_image['styles']['borderRadius'] ?? 8;
            ?>
            <div class="fab-product-image" style="position:relative;width:100%;height:<?php echo intval($image_height); ?>px;overflow:hidden;border-radius:<?php echo intval($image_radius); ?>px;flex-shrink:0;">
                <a href="<?php echo esc_url($product_link); ?>" style="display:block;width:100%;height:100%;">
                    <?php if (has_post_thumbnail()) : ?>
                        <?php the_post_thumbnail('woocommerce_thumbnail', [
                            'style' => 'width:100%;height:100%;object-fit:cover;transition:transform 0.3s ease;',
                            'class' => 'fab-product-img',
                        ]); ?>
                    <?php else : ?>
                        <div style="width:100%;height:100%;background:#f0f0f0;display:flex;align-items:center;justify-content:center;color:#999;">
                            <?php esc_html_e('Pas d\'image', 'fab-woo-cartes'); ?>
                        </div>
                    <?php endif; ?>
                </a>
            </div>
            
            <?php // Section Titre
            $titre_style = $section_titre['style']['typographie'] ?? [];
            $titre_marges = $section_titre['position']['marges'] ?? [10, 0, 5, 0];
            ?>
            <h3 class="fab-product-title" style="margin:<?php echo intval($titre_marges[0]); ?>px <?php echo intval($titre_marges[1]); ?>px <?php echo intval($titre_marges[2]); ?>px <?php echo intval($titre_marges[3]); ?>px;font-size:<?php echo esc_attr($titre_style['size'] ?? '18px'); ?>;font-weight:<?php echo esc_attr($titre_style['weight'] ?? '600'); ?>;color:<?php echo esc_attr($titre_style['color'] ?? '#1a1a1a'); ?>;line-height:1.3;">
                <a href="<?php echo esc_url($product_link); ?>" style="color:inherit;text-decoration:none;">
                    <?php the_title(); ?>
                </a>
            </h3>
            
            <?php // Section Description
            $desc_style = $section_description['style']['typographie'] ?? [];
            $desc_marges = $section_description['position']['marges'] ?? [0, 0, 10, 0];
            $desc_limit = $section_description['style']['limiteMots'] ?? 20;
            $short_desc = wp_trim_words($product->get_short_description(), $desc_limit, '...');
            
            if (!empty($short_desc)) :
            ?>
            <p class="fab-product-description" style="margin:<?php echo intval($desc_marges[0]); ?>px <?php echo intval($desc_marges[1]); ?>px <?php echo intval($desc_marges[2]); ?>px <?php echo intval($desc_marges[3]); ?>px;font-size:<?php echo esc_attr($desc_style['size'] ?? '14px'); ?>;color:<?php echo esc_attr($desc_style['color'] ?? '#666666'); ?>;line-height:1.5;flex-grow:1;">
                <?php echo esc_html($short_desc); ?>
            </p>
            <?php endif; ?>
            
            <?php // Section Prix
            $prix_style = $section_prix['style']['typographie'] ?? [];
            $prix_marges = $section_prix['position']['marges'] ?? [10, 0, 15, 0];
            ?>
            <div class="fab-product-price" style="margin:<?php echo intval($prix_marges[0]); ?>px <?php echo intval($prix_marges[1]); ?>px <?php echo intval($prix_marges[2]); ?>px <?php echo intval($prix_marges[3]); ?>px;font-size:<?php echo esc_attr($prix_style['size'] ?? '22px'); ?>;font-weight:<?php echo esc_attr($prix_style['weight'] ?? '700'); ?>;color:<?php echo esc_attr($prix_style['color'] ?? '#1a1a1a'); ?>;">
                <?php echo $product->get_price_html(); ?>
            </div>
            
            <?php // Section Bouton
            $btn_height = $section_bouton['dimensions']['hauteur'] ?? 48;
            $btn_style = $is_variable ? ($section_bouton['style']['options'] ?? []) : ($section_bouton['style']['panier'] ?? []);
            $btn_text = $is_variable 
                ? ($section_bouton['contenu']['texteOptions'] ?? __('Voir les options', 'fab-woo-cartes'))
                : ($section_bouton['contenu']['textePanier'] ?? __('Ajouter au panier', 'fab-woo-cartes'));
            $btn_bg = $btn_style['backgroundColor'] ?? ($is_variable ? '#1a1a1a' : '#2563eb');
            $btn_color = $btn_style['textColor'] ?? '#ffffff';
            $btn_radius = $btn_style['borderRadius'] ?? 8;
            ?>
            <div class="fab-product-button" style="margin-top:auto;">
                <?php if ($is_variable) : ?>
                    <a href="<?php echo esc_url($product_link); ?>" 
                       class="fab-btn fab-btn-options"
                       style="display:flex;align-items:center;justify-content:center;width:100%;height:<?php echo intval($btn_height); ?>px;background-color:<?php echo esc_attr($btn_bg); ?>;color:<?php echo esc_attr($btn_color); ?>;border-radius:<?php echo intval($btn_radius); ?>px;text-decoration:none;font-weight:600;transition:all 0.3s ease;">
                        <?php echo esc_html($btn_text); ?>
                    </a>
                <?php else : ?>
                    <button type="button"
                            class="fab-btn fab-add-to-cart-btn"
                            data-product-id="<?php echo esc_attr($product_id); ?>"
                            data-quantity="1"
                            style="display:flex;align-items:center;justify-content:center;width:100%;height:<?php echo intval($btn_height); ?>px;background-color:<?php echo esc_attr($btn_bg); ?>;color:<?php echo esc_attr($btn_color); ?>;border:none;border-radius:<?php echo intval($btn_radius); ?>px;cursor:pointer;font-weight:600;font-size:16px;transition:all 0.3s ease;">
                        <?php echo esc_html($btn_text); ?>
                    </button>
                <?php endif; ?>
            </div>
        </div>
        <?php endwhile; wp_reset_postdata(); ?>
    </div>
</div>
