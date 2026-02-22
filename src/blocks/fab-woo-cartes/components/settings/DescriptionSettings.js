/**
 * DescriptionSettings - Paramètres de la section description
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
    { name: 'Gris clair', color: '#999999' },
    { name: 'Gris', color: '#666666' },
    { name: 'Gris foncé', color: '#333333' },
    { name: 'Noir', color: '#1a1a1a' },
];

export default function DescriptionSettings({ settings, onChange }) {
    const style = settings.style || {};
    const typographie = style.typographie || {};
    const position = settings.position || {};
    const marges = position.marges || [0, 0, 10, 0];

    return (
        <PanelBody title={__('Description', 'fab-woo-cartes')} initialOpen={false}>
            <UnitControl
                label={__('Taille de police', 'fab-woo-cartes')}
                value={typographie.size || '14px'}
                onChange={(value) => onChange('style.typographie.size', value)}
                units={[
                    { value: 'px', label: 'px' },
                    { value: 'em', label: 'em' },
                    { value: 'rem', label: 'rem' },
                ]}
            />

            <p>{__('Couleur', 'fab-woo-cartes')}</p>
            <ColorPalette
                colors={COLORS}
                value={typographie.color || '#666666'}
                onChange={(value) => onChange('style.typographie.color', value)}
            />

            <RangeControl
                label={__('Limite de mots', 'fab-woo-cartes')}
                value={style.limiteMots || 20}
                onChange={(value) => onChange('style.limiteMots', value)}
                min={5}
                max={100}
                help={__('Nombre maximum de mots à afficher', 'fab-woo-cartes')}
            />

            <SelectControl
                label={__('Alignement', 'fab-woo-cartes')}
                value={position.alignement || 'left'}
                options={[
                    { value: 'left', label: __('Gauche', 'fab-woo-cartes') },
                    { value: 'center', label: __('Centre', 'fab-woo-cartes') },
                    { value: 'right', label: __('Droite', 'fab-woo-cartes') },
                    { value: 'justify', label: __('Justifié', 'fab-woo-cartes') },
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
