/**
 * CardSettings - Paramètres des cartes produits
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
    { name: 'Blanc', color: '#ffffff' },
    { name: 'Gris clair', color: '#f8f9fa' },
    { name: 'Gris', color: '#e9ecef' },
    { name: 'Noir', color: '#1a1a1a' },
    { name: 'Bleu', color: '#2563eb' },
    { name: 'Rouge', color: '#e53935' },
    { name: 'Vert', color: '#10b981' },
    { name: 'Jaune', color: '#f59e0b' },
];

export default function CardSettings({ settings, onChange }) {
    const dimensions = settings.dimensions || {};
    const styles = settings.styles || {};
    const animation = settings.animation || {};
    const badges = settings.badges || {};
    const badgeDefaut = badges.badgeDefaut || {};

    return (
        <>
            <PanelBody title={__('Dimensions de la carte', 'fab-woo-cartes')} initialOpen={true}>
                <RangeControl
                    label={__('Largeur (px)', 'fab-woo-cartes')}
                    value={dimensions.largeur || 300}
                    onChange={(value) => onChange('dimensions.largeur', value)}
                    min={200}
                    max={600}
                />

                <RangeControl
                    label={__('Hauteur minimum (px)', 'fab-woo-cartes')}
                    value={dimensions.hauteur || 450}
                    onChange={(value) => onChange('dimensions.hauteur', value)}
                    min={300}
                    max={800}
                />
            </PanelBody>

            <PanelBody title={__('Style de la carte', 'fab-woo-cartes')} initialOpen={false}>
                <p>{__('Couleur de fond', 'fab-woo-cartes')}</p>
                <ColorPalette
                    colors={COLORS}
                    value={styles.backgroundColor || '#ffffff'}
                    onChange={(value) => onChange('styles.backgroundColor', value)}
                />

                <RangeControl
                    label={__('Rayon des coins (px)', 'fab-woo-cartes')}
                    value={styles.bordureRadius || 12}
                    onChange={(value) => onChange('styles.bordureRadius', value)}
                    min={0}
                    max={50}
                />

                <RangeControl
                    label={__('Épaisseur de bordure (px)', 'fab-woo-cartes')}
                    value={styles.bordureEpaisseur || 1}
                    onChange={(value) => onChange('styles.bordureEpaisseur', value)}
                    min={0}
                    max={10}
                />

                <p>{__('Couleur de bordure', 'fab-woo-cartes')}</p>
                <ColorPalette
                    colors={COLORS}
                    value={styles.bordureCouleur || '#e0e0e0'}
                    onChange={(value) => onChange('styles.bordureCouleur', value)}
                />
            </PanelBody>

            <PanelBody title={__('Ombre', 'fab-woo-cartes')} initialOpen={false}>
                <ToggleControl
                    label={__('Activer l\'ombre', 'fab-woo-cartes')}
                    checked={styles.ombreActive || false}
                    onChange={(value) => onChange('styles.ombreActive', value)}
                />

                {styles.ombreActive && (
                    <>
                        <RangeControl
                            label={__('Décalage X (px)', 'fab-woo-cartes')}
                            value={styles.ombreX || 0}
                            onChange={(value) => onChange('styles.ombreX', value)}
                            min={-50}
                            max={50}
                        />

                        <RangeControl
                            label={__('Décalage Y (px)', 'fab-woo-cartes')}
                            value={styles.ombreY || 4}
                            onChange={(value) => onChange('styles.ombreY', value)}
                            min={-50}
                            max={50}
                        />

                        <RangeControl
                            label={__('Flou (px)', 'fab-woo-cartes')}
                            value={styles.ombreBlur || 10}
                            onChange={(value) => onChange('styles.ombreBlur', value)}
                            min={0}
                            max={100}
                        />

                        <RangeControl
                            label={__('Étendue (px)', 'fab-woo-cartes')}
                            value={styles.ombreSpread || 0}
                            onChange={(value) => onChange('styles.ombreSpread', value)}
                            min={-20}
                            max={20}
                        />
                    </>
                )}
            </PanelBody>

            <PanelBody title={__('Animation', 'fab-woo-cartes')} initialOpen={false}>
                <SelectControl
                    label={__('Déclencheur', 'fab-woo-cartes')}
                    value={animation.declencheur || 'hover'}
                    options={[
                        { value: 'hover', label: __('Au survol', 'fab-woo-cartes') },
                        { value: 'scroll', label: __('Au défilement', 'fab-woo-cartes') },
                        { value: 'none', label: __('Aucun', 'fab-woo-cartes') },
                    ]}
                    onChange={(value) => onChange('animation.declencheur', value)}
                />

                <SelectControl
                    label={__('Type d\'animation', 'fab-woo-cartes')}
                    value={animation.type || 'scale'}
                    options={[
                        { value: 'scale', label: __('Zoom', 'fab-woo-cartes') },
                        { value: 'lift', label: __('Lever', 'fab-woo-cartes') },
                        { value: 'tilt', label: __('Inclinaison', 'fab-woo-cartes') },
                        { value: 'glow', label: __('Lueur', 'fab-woo-cartes') },
                        { value: 'none', label: __('Aucune', 'fab-woo-cartes') },
                    ]}
                    onChange={(value) => onChange('animation.type', value)}
                />
            </PanelBody>

            <PanelBody title={__('Badge promo', 'fab-woo-cartes')} initialOpen={false}>
                <ToggleControl
                    label={__('Afficher le badge', 'fab-woo-cartes')}
                    checked={badgeDefaut.actif !== false}
                    onChange={(value) => onChange('badges.badgeDefaut.actif', value)}
                />

                {badgeDefaut.actif !== false && (
                    <>
                        <TextControl
                            label={__('Texte du badge', 'fab-woo-cartes')}
                            value={badgeDefaut.libelle || 'PROMO'}
                            onChange={(value) => onChange('badges.badgeDefaut.libelle', value)}
                        />

                        <ToggleControl
                            label={__('Afficher le pourcentage', 'fab-woo-cartes')}
                            checked={badgeDefaut.afficherTaux !== false}
                            onChange={(value) => onChange('badges.badgeDefaut.afficherTaux', value)}
                        />

                        <SelectControl
                            label={__('Position', 'fab-woo-cartes')}
                            value={badgeDefaut.position || 'top-left'}
                            options={[
                                { value: 'top-left', label: __('Haut gauche', 'fab-woo-cartes') },
                                { value: 'top-right', label: __('Haut droite', 'fab-woo-cartes') },
                                { value: 'bottom-left', label: __('Bas gauche', 'fab-woo-cartes') },
                                { value: 'bottom-right', label: __('Bas droite', 'fab-woo-cartes') },
                            ]}
                            onChange={(value) => onChange('badges.badgeDefaut.position', value)}
                        />

                        <p>{__('Couleur de fond', 'fab-woo-cartes')}</p>
                        <ColorPalette
                            colors={COLORS}
                            value={badgeDefaut.bgColor || '#e53935'}
                            onChange={(value) => onChange('badges.badgeDefaut.bgColor', value)}
                        />

                        <p>{__('Couleur du texte', 'fab-woo-cartes')}</p>
                        <ColorPalette
                            colors={COLORS}
                            value={badgeDefaut.textColor || '#ffffff'}
                            onChange={(value) => onChange('badges.badgeDefaut.textColor', value)}
                        />
                    </>
                )}
            </PanelBody>
        </>
    );
}
