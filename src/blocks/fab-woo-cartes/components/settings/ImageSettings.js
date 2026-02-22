/**
 * ImageSettings - Paramètres de la section image
 */
import { __ } from '@wordpress/i18n';
import {
    PanelBody,
    RangeControl,
    SelectControl,
    ToggleControl,
} from '@wordpress/components';

export default function ImageSettings({ settings, onChange }) {
    const dimensions = settings.dimensions || {};
    const styles = settings.styles || {};
    const animation = settings.animation || {};

    return (
        <PanelBody title={__('Image', 'fab-woo-cartes')} initialOpen={false}>
            <RangeControl
                label={__('Hauteur (px)', 'fab-woo-cartes')}
                value={dimensions.hauteur || 200}
                onChange={(value) => onChange('dimensions.hauteur', value)}
                min={100}
                max={400}
            />

            <RangeControl
                label={__('Rayon des coins (px)', 'fab-woo-cartes')}
                value={styles.borderRadius || 8}
                onChange={(value) => onChange('styles.borderRadius', value)}
                min={0}
                max={50}
            />

            <ToggleControl
                label={__('Activer le slider', 'fab-woo-cartes')}
                checked={settings.sliderActif || false}
                onChange={(value) => onChange('sliderActif', value)}
                help={__('Affiche toutes les images du produit en carrousel', 'fab-woo-cartes')}
            />

            <SelectControl
                label={__('Animation au survol', 'fab-woo-cartes')}
                value={animation.type || 'zoom'}
                options={[
                    { value: 'zoom', label: __('Zoom', 'fab-woo-cartes') },
                    { value: 'slide', label: __('Glissement', 'fab-woo-cartes') },
                    { value: 'fade', label: __('Fondu', 'fab-woo-cartes') },
                    { value: 'none', label: __('Aucune', 'fab-woo-cartes') },
                ]}
                onChange={(value) => onChange('animation.type', value)}
            />
        </PanelBody>
    );
}
