/**
 * ButtonSettings - Paramètres de la section bouton
 */
import { __ } from '@wordpress/i18n';
import {
    PanelBody,
    RangeControl,
    SelectControl,
    ToggleControl,
    TextControl,
    ColorPalette,
} from '@wordpress/components';

const COLORS = [
    { name: 'Noir', color: '#1a1a1a' },
    { name: 'Bleu', color: '#2563eb' },
    { name: 'Vert', color: '#10b981' },
    { name: 'Rouge', color: '#e53935' },
    { name: 'Orange', color: '#f59e0b' },
    { name: 'Violet', color: '#8b5cf6' },
    { name: 'Gris', color: '#6b7280' },
    { name: 'Blanc', color: '#ffffff' },
];

export default function ButtonSettings({ settings, onChange }) {
    const dimensions = settings.dimensions || {};
    const contenu = settings.contenu || {};
    const styleOptions = settings.style?.options || {};
    const stylePanier = settings.style?.panier || {};

    return (
        <PanelBody title={__('Bouton', 'fab-woo-cartes')} initialOpen={false}>
            <RangeControl
                label={__('Hauteur (px)', 'fab-woo-cartes')}
                value={dimensions.hauteur || 48}
                onChange={(value) => onChange('dimensions.hauteur', value)}
                min={30}
                max={80}
            />

            <TextControl
                label={__('Texte "Ajouter au panier"', 'fab-woo-cartes')}
                value={contenu.textePanier || 'Ajouter au panier'}
                onChange={(value) => onChange('contenu.textePanier', value)}
            />

            <TextControl
                label={__('Texte "Voir options" (produits variables)', 'fab-woo-cartes')}
                value={contenu.texteOptions || 'Voir les options'}
                onChange={(value) => onChange('contenu.texteOptions', value)}
            />

            <ToggleControl
                label={__('Afficher une icône', 'fab-woo-cartes')}
                checked={contenu.iconeActive !== false}
                onChange={(value) => onChange('contenu.iconeActive', value)}
            />

            {contenu.iconeActive !== false && (
                <SelectControl
                    label={__('Position de l\'icône', 'fab-woo-cartes')}
                    value={settings.position?.positionIcone || 'before'}
                    options={[
                        { value: 'before', label: __('Avant le texte', 'fab-woo-cartes') },
                        { value: 'after', label: __('Après le texte', 'fab-woo-cartes') },
                    ]}
                    onChange={(value) => onChange('position.positionIcone', value)}
                />
            )}

            <h4 style={{ marginTop: '20px', marginBottom: '10px' }}>
                {__('Style bouton "Ajouter au panier"', 'fab-woo-cartes')}
            </h4>

            <p>{__('Couleur de fond', 'fab-woo-cartes')}</p>
            <ColorPalette
                colors={COLORS}
                value={stylePanier.backgroundColor || '#2563eb'}
                onChange={(value) => onChange('style.panier.backgroundColor', value)}
            />

            <p>{__('Couleur du texte', 'fab-woo-cartes')}</p>
            <ColorPalette
                colors={COLORS}
                value={stylePanier.textColor || '#ffffff'}
                onChange={(value) => onChange('style.panier.textColor', value)}
            />

            <RangeControl
                label={__('Rayon des coins (px)', 'fab-woo-cartes')}
                value={stylePanier.borderRadius || 8}
                onChange={(value) => onChange('style.panier.borderRadius', value)}
                min={0}
                max={30}
            />

            <h4 style={{ marginTop: '20px', marginBottom: '10px' }}>
                {__('Style bouton "Voir options"', 'fab-woo-cartes')}
            </h4>

            <p>{__('Couleur de fond', 'fab-woo-cartes')}</p>
            <ColorPalette
                colors={COLORS}
                value={styleOptions.backgroundColor || '#1a1a1a'}
                onChange={(value) => onChange('style.options.backgroundColor', value)}
            />

            <p>{__('Couleur du texte', 'fab-woo-cartes')}</p>
            <ColorPalette
                colors={COLORS}
                value={styleOptions.textColor || '#ffffff'}
                onChange={(value) => onChange('style.options.textColor', value)}
            />

            <RangeControl
                label={__('Rayon des coins (px)', 'fab-woo-cartes')}
                value={styleOptions.borderRadius || 8}
                onChange={(value) => onChange('style.options.borderRadius', value)}
                min={0}
                max={30}
            />
        </PanelBody>
    );
}
