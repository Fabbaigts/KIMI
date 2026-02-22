/**
 * ContainerSettings - Paramètres du conteneur principal
 */
import { __ } from '@wordpress/i18n';
import {
    PanelBody,
    RangeControl,
    SelectControl,
    ToggleControl,
    __experimentalUnitControl as UnitControl,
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
];

export default function ContainerSettings({ settings, categories, onChange }) {
    const base = settings.base || {};
    const dimensions = settings.dimensions || {};
    const marges = settings.marges || {};
    const styles = settings.styles || {};

    return (
        <>
            <PanelBody title={__('Source des produits', 'fab-woo-cartes')} initialOpen={true}>
                <SelectControl
                    label={__('Afficher', 'fab-woo-cartes')}
                    value={base.produitsSource || 'tous'}
                    options={[
                        { value: 'tous', label: __('Tous les produits', 'fab-woo-cartes') },
                        { value: 'en_promo', label: __('En promotion', 'fab-woo-cartes') },
                        { value: 'populaires', label: __('Les plus populaires', 'fab-woo-cartes') },
                        { value: 'recents', label: __('Les plus récents', 'fab-woo-cartes') },
                    ]}
                    onChange={(value) => onChange('base.produitsSource', value)}
                />

                {categories.length > 0 && (
                    <SelectControl
                        label={__('Catégorie', 'fab-woo-cartes')}
                        value={base.categorieId || 0}
                        options={categories}
                        onChange={(value) => onChange('base.categorieId', parseInt(value))}
                    />
                )}

                <RangeControl
                    label={__('Nombre de produits', 'fab-woo-cartes')}
                    value={base.produitsMax || 12}
                    onChange={(value) => onChange('base.produitsMax', value)}
                    min={1}
                    max={50}
                />
            </PanelBody>

            <PanelBody title={__('Dimensions', 'fab-woo-cartes')} initialOpen={false}>
                <UnitControl
                    label={__('Largeur', 'fab-woo-cartes')}
                    value={dimensions.largeur || '100%'}
                    onChange={(value) => onChange('dimensions.largeur', value)}
                    units={[
                        { value: '%', label: '%' },
                        { value: 'px', label: 'px' },
                        { value: 'vw', label: 'vw' },
                    ]}
                />

                <UnitControl
                    label={__('Hauteur minimum', 'fab-woo-cartes')}
                    value={dimensions.hauteur || 'auto'}
                    onChange={(value) => onChange('dimensions.hauteur', value)}
                    units={[
                        { value: 'px', label: 'px' },
                        { value: 'vh', label: 'vh' },
                        { value: 'auto', label: 'auto' },
                    ]}
                />
            </PanelBody>

            <PanelBody title={__('Espacement', 'fab-woo-cartes')} initialOpen={false}>
                <RangeControl
                    label={__('Écart entre les cartes', 'fab-woo-cartes')}
                    value={marges.gap || 20}
                    onChange={(value) => onChange('marges.gap', value)}
                    min={0}
                    max={100}
                />

                <RangeControl
                    label={__('Padding haut', 'fab-woo-cartes')}
                    value={marges.padding?.[0] || 20}
                    onChange={(value) => {
                        const newPadding = [...(marges.padding || [20, 20, 20, 20])];
                        newPadding[0] = value;
                        onChange('marges.padding', newPadding);
                    }}
                    min={0}
                    max={100}
                />

                <RangeControl
                    label={__('Padding droite', 'fab-woo-cartes')}
                    value={marges.padding?.[1] || 20}
                    onChange={(value) => {
                        const newPadding = [...(marges.padding || [20, 20, 20, 20])];
                        newPadding[1] = value;
                        onChange('marges.padding', newPadding);
                    }}
                    min={0}
                    max={100}
                />

                <RangeControl
                    label={__('Padding bas', 'fab-woo-cartes')}
                    value={marges.padding?.[2] || 20}
                    onChange={(value) => {
                        const newPadding = [...(marges.padding || [20, 20, 20, 20])];
                        newPadding[2] = value;
                        onChange('marges.padding', newPadding);
                    }}
                    min={0}
                    max={100}
                />

                <RangeControl
                    label={__('Padding gauche', 'fab-woo-cartes')}
                    value={marges.padding?.[3] || 20}
                    onChange={(value) => {
                        const newPadding = [...(marges.padding || [20, 20, 20, 20])];
                        newPadding[3] = value;
                        onChange('marges.padding', newPadding);
                    }}
                    min={0}
                    max={100}
                />
            </PanelBody>

            <PanelBody title={__('Apparence', 'fab-woo-cartes')} initialOpen={false}>
                <p>{__('Couleur de fond', 'fab-woo-cartes')}</p>
                <ColorPalette
                    colors={COLORS}
                    value={styles.backgroundColor || '#f8f9fa'}
                    onChange={(value) => onChange('styles.backgroundColor', value)}
                />

                <ToggleControl
                    label={__('Afficher la bordure', 'fab-woo-cartes')}
                    checked={styles.bordureActive || false}
                    onChange={(value) => onChange('styles.bordureActive', value)}
                />

                {styles.bordureActive && (
                    <>
                        <RangeControl
                            label={__('Épaisseur de bordure', 'fab-woo-cartes')}
                            value={styles.bordureEpaisseur || 1}
                            onChange={(value) => onChange('styles.bordureEpaisseur', value)}
                            min={1}
                            max={10}
                        />

                        <RangeControl
                            label={__('Rayon de bordure', 'fab-woo-cartes')}
                            value={styles.bordureRadius || 8}
                            onChange={(value) => onChange('styles.bordureRadius', value)}
                            min={0}
                            max={50}
                        />

                        <p>{__('Couleur de bordure', 'fab-woo-cartes')}</p>
                        <ColorPalette
                            colors={COLORS}
                            value={styles.bordureCouleur || '#e0e0e0'}
                            onChange={(value) => onChange('styles.bordureCouleur', value)}
                        />
                    </>
                )}
            </PanelBody>

            <PanelBody title={__('Tri', 'fab-woo-cartes')} initialOpen={false}>
                <ToggleControl
                    label={__('Activer le tri', 'fab-woo-cartes')}
                    checked={settings.tri?.actif || false}
                    onChange={(value) => onChange('tri.actif', value)}
                />

                {settings.tri?.actif && (
                    <SelectControl
                        label={__('Type de tri', 'fab-woo-cartes')}
                        value={settings.tri?.type || 'date-desc'}
                        options={[
                            { value: 'date-desc', label: __('Plus récents', 'fab-woo-cartes') },
                            { value: 'date-asc', label: __('Plus anciens', 'fab-woo-cartes') },
                            { value: 'prix-asc', label: __('Prix croissant', 'fab-woo-cartes') },
                            { value: 'prix-desc', label: __('Prix décroissant', 'fab-woo-cartes') },
                            { value: 'nom-asc', label: __('Nom A-Z', 'fab-woo-cartes') },
                            { value: 'nom-desc', label: __('Nom Z-A', 'fab-woo-cartes') },
                        ]}
                        onChange={(value) => onChange('tri.type', value)}
                    />
                )}
            </PanelBody>
        </>
    );
}
