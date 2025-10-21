import productDetailsFromId from './productDetailsFromId';
import { get } from 'lodash';

export default function(dealer, idsOnly = false) {

    let products = [];

    /* const onboardingProduct = get(dealer, 'dealer_onboarding.product.id', null);

    // If the dealer is in onboarding
    if (onboardingProduct) {
        products.push(onboardingProduct);
    } */

    const dealerProducts = get(dealer, 'products.data', null);
    // Append any dealer products
    if (Array.isArray(dealerProducts)) {
        const dealerProductIds = dealerProducts.map(product => product.id);
        // Combine arrays
        products = [...products, ...dealerProductIds];
    }

    // Create a unique array of products
    const uniqueProducts = [ ...new Set(products) ];

    // If we're only returning IDs there's nothing else to do
    if (idsOnly) {
        return uniqueProducts;
    }

    // Now retrieve all friendly names for the products
    return uniqueProducts.map(productDetailsFromId);
}


