/**
 * ProductCard - Composant de prévisualisation d'une carte produit
 */
import { __ } from '@wordpress/i18n';

export default function ProductCard({
    product,
    cardSettings,
    imageSettings,
    titleSettings,
    descriptionSettings,
    priceSettings,
    buttonSettings,
}) {
    // Extraire les données du produit
    const {
        name,
        short_description,
        prices,
        images,
        on_sale,
        type,
        permalink,
    } = product;

    const isVariable = type === 'variable';
    const imageUrl = images?.[0]?.src || 'https://via.placeholder.com/300x300?text=No+Image';
    const imageAlt = images?.[0]?.alt || name;

    // Calculer le prix formaté
    const formatPrice = (price, currency = 'EUR') => {
        const num = parseFloat(price) / 100;
        return new Intl.NumberFormat('fr-FR', {
            style: 'currency',
            currency: currency,
        }).format(num);
    };

    const currentPrice = prices?.price ? formatPrice(prices.price, prices.currency_code) : '0 €';
    const regularPrice = prices?.regular_price ? formatPrice(prices.regular_price, prices.currency_code) : null;
    const isOnSale = on_sale && regularPrice && prices.price !== prices.regular_price;

    // Calculer le pourcentage de réduction
    let discountPercent = 0;
    if (isOnSale && prices.regular_price > 0) {
        discountPercent = Math.round(
            ((prices.regular_price - prices.price) / prices.regular_price) * 100
        );
    }

    // Styles de la carte
    const cardStyle = {
        width: `${cardSettings.dimensions?.largeur || 300}px`,
        minHeight: `${cardSettings.dimensions?.hauteur || 450}px`,
        backgroundColor: cardSettings.styles?.backgroundColor || '#ffffff',
        borderRadius: `${cardSettings.styles?.bordureRadius || 12}px`,
        border: `${cardSettings.styles?.bordureEpaisseur || 1}px ${cardSettings.styles?.bordureType || 'solid'} ${cardSettings.styles?.bordureCouleur || '#e0e0e0'}`,
        padding: cardSettings.marges?.padding
            ? `${cardSettings.marges.padding[0]}px ${cardSettings.marges.padding[1]}px ${cardSettings.marges.padding[2]}px ${cardSettings.marges.padding[3]}px`
            : '15px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
        transition: 'all 0.3s ease',
        boxShadow: cardSettings.styles?.ombreActive
            ? `${cardSettings.styles.ombreX || 0}px ${cardSettings.styles.ombreY || 4}px ${cardSettings.styles.ombreBlur || 10}px ${cardSettings.styles.ombreSpread || 0}px ${cardSettings.styles.ombreCouleur || 'rgba(0,0,0,0.1)'}`
            : 'none',
    };

    // Styles de l'image
    const imageContainerStyle = {
        position: 'relative',
        width: '100%',
        height: `${imageSettings.dimensions?.hauteur || 200}px`,
        overflow: 'hidden',
        borderRadius: `${imageSettings.styles?.borderRadius || 8}px`,
        flexShrink: 0,
    };

    const imageStyle = {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
    };

    // Styles du badge
    const badge = cardSettings.badges?.badgeDefaut;
    const showBadge = isOnSale && badge?.actif;
    const badgePosition = badge?.position || 'top-left';
    const badgeStyle = {
        position: 'absolute',
        [badgePosition.includes('top') ? 'top' : 'bottom']: '10px',
        [badgePosition.includes('left') ? 'left' : 'right']: '10px',
        backgroundColor: badge?.bgColor || '#e53935',
        color: badge?.textColor || '#ffffff',
        padding: '4px 10px',
        fontSize: '12px',
        fontWeight: 'bold',
        borderRadius: '4px',
        zIndex: 10,
    };

    // Styles du titre
    const titleTypo = titleSettings.style?.typographie || {};
    const titleMarges = titleSettings.position?.marges || [10, 0, 5, 0];
    const titleStyle = {
        margin: `${titleMarges[0]}px ${titleMarges[1]}px ${titleMarges[2]}px ${titleMarges[3]}px`,
        fontSize: titleTypo.size || '18px',
        fontWeight: titleTypo.weight || '600',
        color: titleTypo.color || '#1a1a1a',
        lineHeight: 1.3,
    };

    // Styles de la description
    const descTypo = descriptionSettings.style?.typographie || {};
    const descMarges = descriptionSettings.position?.marges || [0, 0, 10, 0];
    const descLimit = descriptionSettings.style?.limiteMots || 20;
    const descStyle = {
        margin: `${descMarges[0]}px ${descMarges[1]}px ${descMarges[2]}px ${descMarges[3]}px`,
        fontSize: descTypo.size || '14px',
        color: descTypo.color || '#666666',
        lineHeight: 1.5,
        flexGrow: 1,
    };

    // Tronquer la description
    const truncateText = (text, wordLimit) => {
        if (!text) return '';
        const words = text.replace(/<[^>]*>/g, '').split(' ');
        if (words.length <= wordLimit) return text.replace(/<[^>]*>/g, '');
        return words.slice(0, wordLimit).join(' ') + '...';
    };

    // Styles du prix
    const priceTypo = priceSettings.style?.typographie || {};
    const priceMarges = priceSettings.position?.marges || [10, 0, 15, 0];
    const priceStyle = {
        margin: `${priceMarges[0]}px ${priceMarges[1]}px ${priceMarges[2]}px ${priceMarges[3]}px`,
        fontSize: priceTypo.size || '22px',
        fontWeight: priceTypo.weight || '700',
        color: priceTypo.color || '#1a1a1a',
    };

    // Styles du bouton
    const btnHeight = buttonSettings.dimensions?.hauteur || 48;
    const btnConfig = isVariable ? buttonSettings.style?.options : buttonSettings.style?.panier;
    const btnText = isVariable
        ? (buttonSettings.contenu?.texteOptions || __('Voir les options', 'fab-woo-cartes'))
        : (buttonSettings.contenu?.textePanier || __('Ajouter au panier', 'fab-woo-cartes'));
    
    const buttonStyle = {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: `${btnHeight}px`,
        backgroundColor: btnConfig?.backgroundColor || (isVariable ? '#1a1a1a' : '#2563eb'),
        color: btnConfig?.textColor || '#ffffff',
        border: btnConfig?.border || 'none',
        borderRadius: `${btnConfig?.borderRadius || 8}px`,
        cursor: 'pointer',
        fontWeight: 600,
        fontSize: '16px',
        textDecoration: 'none',
        transition: 'all 0.3s ease',
    };

    return (
        <div className="fab-product-card-preview" style={cardStyle}>
            {/* Badge promo */}
            {showBadge && (
                <span style={badgeStyle}>
                    {badge.afficherTaux && discountPercent > 0
                        ? `-${discountPercent}%`
                        : badge.libelle || 'PROMO'}
                </span>
            )}

            {/* Image */}
            <div style={imageContainerStyle}>
                <img src={imageUrl} alt={imageAlt} style={imageStyle} />
            </div>

            {/* Titre */}
            <h3 style={titleStyle}>{name}</h3>

            {/* Description */}
            {short_description && (
                <p style={descStyle}>
                    {truncateText(short_description, descLimit)}
                </p>
            )}

            {/* Prix */}
            <div style={priceStyle}>
                {isOnSale && (
                    <span style={{
                        textDecoration: 'line-through',
                        color: priceSettings.style?.prixBarreColor || '#999',
                        fontSize: '0.8em',
                        marginRight: '8px',
                    }}>
                        {regularPrice}
                    </span>
                )}
                <span>{currentPrice}</span>
            </div>

            {/* Bouton */}
            <div style={{ marginTop: 'auto' }}>
                <button style={buttonStyle}>
                    {btnText}
                </button>
            </div>
        </div>
    );
}
