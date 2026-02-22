/**
 * TitleSettings - Paramètres de la section titre
 */
import { __ } from '@wordpress/i18n';
import {
    PanelBody,
    RangeControl,
    SelectControl,
    ColorPalette,
    __experimentalUnitControl as UnitControl,
} from '@wordpress/components';

const COLORS = [
    { name: 'Noir', color: '#1a1a1a' },
    { name: 'Gris foncé', color: '#333333' },
    { name: 'Gris', color: '#666666' },
    { name: 'Blanc', color: '#ffffff' },
    { name: 'Bleu', color: '#2563eb' },
];

export default function TitleSettings({ settings, onChange }) {
    const style = settings.style || {};
    const typographie = style.typographie || {};
    const position = settings.position || {};
    const marges = position.marges || [10, 0, 5, 0];

    return (
        <PanelBody title={__('Titre', 'fab-woo-cartes')} initialOpen={false}>
            <UnitControl
                label={__('Taille de police', 'fab-woo-cartes')}
                value={typographie.size || '18px'}
                onChange={(value) => onChange('style.typographie.size', value)}
                units={[
                    { value: 'px', label: 'px' },
                    { value: 'em', label: 'em' },
                    { value: 'rem', label: 'rem' },
                ]}
            />

            <SelectControl
                label={__('Épaisseur', 'fab-woo-cartes')}
                value={typographie.weight || '600'}
                options={[
                    { value: '400', label: __('Normal', 'fab-woo-cartes') },
                    { value: '500', label: __('Medium', 'fab-woo-cartes') },
                    { value: '600', label: __('Semi-bold', 'fab-woo-cartes') },
                    { value: '700', label: __('Bold', 'fab-woo-cartes') },
                ]}
                onChange={(value) => onChange('style.typographie.weight', value)}
            />

            <p>{__('Couleur', 'fab-woo-cartes')}</p>
            <ColorPalette
                colors={COLORS}
                value={typographie.color || '#1a1a1a'}
                onChange={(value) => onChange('style.typographie.color', value)}
            />

            <SelectControl
                label={__('Alignement', 'fab-woo-cartes')}
                value={position.alignement || 'left'}
                options={[
                    { value: 'left', label: __('Gauche', 'fab-woo-cartes') },
                    { value: 'center', label: __('Centre', 'fab-woo-cartes') },
                    { value: 'right', label: __('Droite', 'fab-woo-cartes') },
                ]}
                onChange={(value) => onChange('position.alignement', value)}
            />

            <RangeControl
                label={__('Marge haute (px)', 'fab-woo-cartes')}
                value={marges[0]}
                onChange={(value) => {
                    const newMarges = [...marges];
                    newMarges[0] = value;
                    onChange('position.marges', newMarges);
                }}
                min={0}
                max={50}
            />

            <RangeControl
                label={__('Marge basse (px)', 'fab-woo-cartes')}
                value={marges[2]}
                onChange={(value) => {
                    const newMarges = [...marges];
                    newMarges[2] = value;
                    onChange('position.marges', newMarges);
                }}
                min={0}
                max={50}
            />
        </PanelBody>
    );
}
