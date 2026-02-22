/**
 * Fab Woo Cartes - Script frontend (view.js)
 * Gère les interactions côté visiteur
 */
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';

// Initialisation au chargement du DOM
document.addEventListener('DOMContentLoaded', () => {
    initSwipers();
    initAnimations();
    initAddToCart();
});

/**
 * Initialise les sliders Swiper pour les galeries d'images
 */
function initSwipers() {
    const swiperContainers = document.querySelectorAll('.fab-swiper-container');
    
    swiperContainers.forEach((container) => {
        new Swiper(container, {
            modules: [Navigation, Pagination, Autoplay],
            navigation: {
                nextEl: container.querySelector('.swiper-button-next'),
                prevEl: container.querySelector('.swiper-button-prev'),
            },
            pagination: {
                el: container.querySelector('.swiper-pagination'),
                clickable: true,
            },
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
        });
    });
}

/**
 * Initialise les animations des cartes
 */
function initAnimations() {
    const cards = document.querySelectorAll('.fab-product-card[data-animation]');
    
    cards.forEach((card) => {
        const animationType = card.dataset.animation;
        const trigger = card.dataset.animationTrigger || 'hover';
        
        if (trigger === 'hover') {
            card.addEventListener('mouseenter', () => {
                card.classList.add(`fab-animate-${animationType}`);
            });
            
            card.addEventListener('mouseleave', () => {
                card.classList.remove(`fab-animate-${animationType}`);
            });
        }
    });
}

/**
 * Initialise l'ajout au panier AJAX
 */
function initAddToCart() {
    const addToCartButtons = document.querySelectorAll('.fab-add-to-cart-btn');
    
    addToCartButtons.forEach((button) => {
        button.addEventListener('click', async (e) => {
            e.preventDefault();
            
            const productId = button.dataset.productId;
            const quantity = button.dataset.quantity || 1;
            
            if (!productId) return;
            
            // Animation de chargement
            button.classList.add('fab-loading');
            const originalText = button.innerHTML;
            button.innerHTML = '<span class="fab-spinner"></span>';
            
            try {
                // Utiliser l'API WooCommerce Store
                const response = await fetch('/wp-json/wc/store/v1/cart/add-item', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Nonce': window.fabWooCartes?.nonce || '',
                    },
                    body: JSON.stringify({
                        id: parseInt(productId),
                        quantity: parseInt(quantity),
                    }),
                });
                
                if (response.ok) {
                    button.classList.remove('fab-loading');
                    button.classList.add('fab-success');
                    button.innerHTML = '✓ Ajouté';
                    
                    // Mettre à jour le mini-panier si disponible
                    if (typeof jQuery !== 'undefined' && jQuery(document.body).trigger) {
                        jQuery(document.body).trigger('wc_fragment_refresh');
                    }
                    
                    setTimeout(() => {
                        button.classList.remove('fab-success');
                        button.innerHTML = originalText;
                    }, 2000);
                } else {
                    throw new Error('Erreur lors de l\'ajout');
                }
            } catch (error) {
                console.error('Erreur ajout panier:', error);
                button.classList.remove('fab-loading');
                button.classList.add('fab-error');
                button.innerHTML = 'Erreur';
                
                setTimeout(() => {
                    button.classList.remove('fab-error');
                    button.innerHTML = originalText;
                }, 2000);
            }
        });
    });
}
