/**
 * PriceSettings - Paramètres de la section prix
 */
import { __ } from '@wordpress/i18n';
import {
    PanelBody,
    RangeControl,
    SelectControl,
    ToggleControl,
    TextControl,
    ColorPalette,
    __experimentalUnitControl as UnitControl,
} from '@wordpress/components';

const COLORS = [
    { name: 'Noir', color: '#1a1a1a' },
    { name: 'Rouge', color: '#e53935' },
    { name: 'Vert', color: '#10b981' },
    { name: 'Bleu', color: '#2563eb' },
    { name: 'Gris', color: '#666666' },
];

export default function PriceSettings({ settings, onChange }) {
    const style = settings.style || {};
    const typographie = style.typographie || {};
    const position = settings.position || {};
    const marges = position.marges || [10, 0, 15, 0];
    const base = settings.base || {};

    return (
        <PanelBody title={__('Prix', 'fab-woo-cartes')} initialOpen={false}>
            <UnitControl
                label={__('Taille de police', 'fab-woo-cartes')}
                value={typographie.size || '22px'}
                onChange={(value) => onChange('style.typographie.size', value)}
                units={[
                    { value: 'px', label: 'px' },
                    { value: 'em', label: 'em' },
                    { value: 'rem', label: 'rem' },
                ]}
            />

            <SelectControl
                label={__('Épaisseur', 'fab-woo-cartes')}
                value={typographie.weight || '700'}
                options={[
                    { value: '400', label: __('Normal', 'fab-woo-cartes') },
                    { value: '500', label: __('Medium', 'fab-woo-cartes') },
                    { value: '600', label: __('Semi-bold', 'fab-woo-cartes') },
                    { value: '700', label: __('Bold', 'fab-woo-cartes') },
                    { value: '800', label: __('Extra-bold', 'fab-woo-cartes') },
                ]}
                onChange={(value) => onChange('style.typographie.weight', value)}
            />

            <p>{__('Couleur du prix', 'fab-woo-cartes')}</p>
            <ColorPalette
                colors={COLORS}
                value={typographie.color || '#1a1a1a'}
                onChange={(value) => onChange('style.typographie.color', value)}
            />

            <ToggleControl
                label={__('Afficher le prix barré', 'fab-woo-cartes')}
                checked={base.afficherRemise !== false}
                onChange={(value) => onChange('base.afficherRemise', value)}
            />

            {base.afficherRemise !== false && (
                <>
                    <p>{__('Couleur du prix barré', 'fab-woo-cartes')}</p>
                    <ColorPalette
                        colors={[
                            { name: 'Gris', color: '#999999' },
                            { name: 'Gris clair', color: '#cccccc' },
                            { name: 'Rouge', color: '#e53935' },
                        ]}
                        value={style.prixBarreColor || '#999999'}
                        onChange={(value) => onChange('style.prixBarreColor', value)}
                    />
                </>
            )}

            <TextControl
                label={__('Texte avant le prix', 'fab-woo-cartes')}
                value={base.texteAvant || ''}
                onChange={(value) => onChange('base.texteAvant', value)}
                placeholder={__('Ex: À partir de', 'fab-woo-cartes')}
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
