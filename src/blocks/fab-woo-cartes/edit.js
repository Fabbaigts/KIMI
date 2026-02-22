/**
 * Fab Woo Cartes - Composant Edit (Éditeur Gutenberg)
 */
import { __ } from '@wordpress/i18n';
import { useBlockProps, InspectorControls } from '@wordpress/block-editor';
import { useState, useEffect } from '@wordpress/element';
import apiFetch from '@wordpress/api-fetch';
import {
    PanelBody,
    PanelRow,
    RangeControl,
    SelectControl,
    TextControl,
    ToggleControl,
    ColorPicker,
    ColorPalette,
    TabPanel,
    __experimentalBoxControl as BoxControl,
    __experimentalUnitControl as UnitControl,
    Spinner,
    Placeholder,
} from '@wordpress/components';

// Composants internes
import ProductCard from './components/ProductCard';
import ContainerSettings from './components/settings/ContainerSettings';
import CardSettings from './components/settings/CardSettings';
import ImageSettings from './components/settings/ImageSettings';
import TitleSettings from './components/settings/TitleSettings';
import DescriptionSettings from './components/settings/DescriptionSettings';
import PriceSettings from './components/settings/PriceSettings';
import ButtonSettings from './components/settings/ButtonSettings';

export default function Edit({ attributes, setAttributes }) {
    const {
        conteneurGeneral,
        carte,
        sectionImage,
        sectionTitre,
        sectionDescription,
        sectionPrix,
        sectionBouton,
    } = attributes;

    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Charger les produits WooCommerce
    useEffect(() => {
        setLoading(true);
        setError(null);

        const params = new URLSearchParams({
            per_page: conteneurGeneral.base.produitsMax || 12,
            status: 'publish',
        });

        if (conteneurGeneral.base.categorieId > 0) {
            params.append('category', conteneurGeneral.base.categorieId);
        }

        apiFetch({ path: `/wc/store/v1/products?${params.toString()}` })
            .then((data) => {
                setProducts(data);
                setLoading(false);
            })
            .catch((err) => {
                console.error('Erreur chargement produits:', err);
                // Fallback: essayer l'API REST WP
                apiFetch({ path: `/wp/v2/product?${params.toString()}` })
                    .then((data) => {
                        setProducts(data);
                        setLoading(false);
                    })
                    .catch((err2) => {
                        setError('Impossible de charger les produits. Vérifiez que WooCommerce est actif.');
                        setLoading(false);
                        // Mode démo avec produits factices
                        setProducts(getDemoProducts());
                    });
            });
    }, [conteneurGeneral.base.produitsMax, conteneurGeneral.base.categorieId]);

    // Charger les catégories WooCommerce
    useEffect(() => {
        apiFetch({ path: '/wc/store/v1/products/categories' })
            .then((data) => {
                setCategories([
                    { value: 0, label: __('Toutes les catégories', 'fab-woo-cartes') },
                    ...data.map((cat) => ({
                        value: cat.id,
                        label: cat.name,
                    })),
                ]);
            })
            .catch(() => {
                // Fallback
                apiFetch({ path: '/wp/v2/product_cat' })
                    .then((data) => {
                        setCategories([
                            { value: 0, label: __('Toutes les catégories', 'fab-woo-cartes') },
                            ...data.map((cat) => ({
                                value: cat.id,
                                label: cat.name,
                            })),
                        ]);
                    })
                    .catch(() => {
                        setCategories([
                            { value: 0, label: __('Toutes les catégories', 'fab-woo-cartes') },
                        ]);
                    });
            });
    }, []);

    // Produits de démonstration
    const getDemoProducts = () => {
        return Array.from({ length: conteneurGeneral.base.produitsMax }, (_, i) => ({
            id: i + 1,
            name: `Produit Démo ${i + 1}`,
            short_description: 'Description du produit de démonstration pour prévisualiser le bloc.',
            prices: {
                price: ((i + 1) * 1000 + 900).toString(),
                regular_price: ((i + 1) * 1500).toString(),
                sale_price: ((i + 1) * 1000 + 900).toString(),
                currency_code: 'EUR',
            },
            images: [
                {
                    src: `https://picsum.photos/400/400?random=${i}`,
                    alt: `Produit ${i + 1}`,
                },
            ],
            on_sale: i % 2 === 0,
            type: i % 3 === 0 ? 'variable' : 'simple',
            permalink: '#',
        }));
    };

    // Mettre à jour un attribut imbriqué
    const updateAttribute = (section, path, value) => {
        const keys = path.split('.');
        const newSection = JSON.parse(JSON.stringify(attributes[section]));
        
        let current = newSection;
        for (let i = 0; i < keys.length - 1; i++) {
            if (!current[keys[i]]) {
                current[keys[i]] = {};
            }
            current = current[keys[i]];
        }
        current[keys[keys.length - 1]] = value;
        
        setAttributes({ [section]: newSection });
    };

    // Styles du conteneur
    const containerStyles = {
        width: conteneurGeneral.dimensions.largeur,
        minHeight: conteneurGeneral.dimensions.hauteur,
        backgroundColor: conteneurGeneral.styles.backgroundColor,
        backgroundImage: conteneurGeneral.styles.backgroundImage 
            ? `url(${conteneurGeneral.styles.backgroundImage})` 
            : 'none',
        backgroundSize: conteneurGeneral.styles.backgroundSize,
        padding: `${conteneurGeneral.marges.padding[0]}px ${conteneurGeneral.marges.padding[1]}px ${conteneurGeneral.marges.padding[2]}px ${conteneurGeneral.marges.padding[3]}px`,
        gap: `${conteneurGeneral.marges.gap}px`,
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        borderRadius: conteneurGeneral.styles.bordureActive 
            ? `${conteneurGeneral.styles.bordureRadius}px` 
            : '0',
        border: conteneurGeneral.styles.bordureActive 
            ? `${conteneurGeneral.styles.bordureEpaisseur}px ${conteneurGeneral.styles.bordureType} ${conteneurGeneral.styles.bordureCouleur}` 
            : 'none',
    };

    const blockProps = useBlockProps({
        className: 'fab-woo-cartes-editor',
    });

    return (
        <>
            <InspectorControls>
                <TabPanel
                    className="fab-woo-tabs"
                    activeClass="is-active"
                    tabs={[
                        { name: 'conteneur', title: __('Conteneur', 'fab-woo-cartes'), className: 'tab-conteneur' },
                        { name: 'carte', title: __('Carte', 'fab-woo-cartes'), className: 'tab-carte' },
                        { name: 'sections', title: __('Sections', 'fab-woo-cartes'), className: 'tab-sections' },
                    ]}
                >
                    {(tab) => {
                        switch (tab.name) {
                            case 'conteneur':
                                return (
                                    <ContainerSettings
                                        settings={conteneurGeneral}
                                        categories={categories}
                                        onChange={(path, value) => updateAttribute('conteneurGeneral', path, value)}
                                    />
                                );
                            case 'carte':
                                return (
                                    <CardSettings
                                        settings={carte}
                                        onChange={(path, value) => updateAttribute('carte', path, value)}
                                    />
                                );
                            case 'sections':
                                return (
                                    <>
                                        <ImageSettings
                                            settings={sectionImage}
                                            onChange={(path, value) => updateAttribute('sectionImage', path, value)}
                                        />
                                        <TitleSettings
                                            settings={sectionTitre}
                                            onChange={(path, value) => updateAttribute('sectionTitre', path, value)}
                                        />
                                        <DescriptionSettings
                                            settings={sectionDescription}
                                            onChange={(path, value) => updateAttribute('sectionDescription', path, value)}
                                        />
                                        <PriceSettings
                                            settings={sectionPrix}
                                            onChange={(path, value) => updateAttribute('sectionPrix', path, value)}
                                        />
                                        <ButtonSettings
                                            settings={sectionBouton}
                                            onChange={(path, value) => updateAttribute('sectionBouton', path, value)}
                                        />
                                    </>
                                );
                            default:
                                return null;
                        }
                    }}
                </TabPanel>
            </InspectorControls>

            <div {...blockProps}>
                {loading ? (
                    <Placeholder
                        icon="cart"
                        label={__('Fab Woo Cartes', 'fab-woo-cartes')}
                    >
                        <Spinner />
                        <p>{__('Chargement des produits...', 'fab-woo-cartes')}</p>
                    </Placeholder>
                ) : error ? (
                    <Placeholder
                        icon="warning"
                        label={__('Fab Woo Cartes', 'fab-woo-cartes')}
                    >
                        <p>{error}</p>
                        <p>{__('Affichage en mode démo.', 'fab-woo-cartes')}</p>
                    </Placeholder>
                ) : null}

                <div className="fab-woo-container" style={containerStyles}>
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            cardSettings={carte}
                            imageSettings={sectionImage}
                            titleSettings={sectionTitre}
                            descriptionSettings={sectionDescription}
                            priceSettings={sectionPrix}
                            buttonSettings={sectionBouton}
                        />
                    ))}
                </div>
            </div>
        </>
    );
}
