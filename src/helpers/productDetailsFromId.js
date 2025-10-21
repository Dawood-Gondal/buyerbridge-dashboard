import featureDetailsFromId from './featureDetailsFromId';

export default function(productId) {
    const products = [
        {
            id: 1,
            name: 'VDP 500',
            features: [ 1, 3, 4, 5, 6, 7, 8, 9 ]
        },
        {
            id: 2,
            name: 'VDP 1000',
            features: [ 1, 3, 4, 5, 6, 7, 8, 9 ]
        },
        {
            id: 3,
            name: 'VDP 2500',
            features: [ 1, 3, 4, 5, 6, 7, 8, 9 ]
        },
        {
            id: 4,
            name: 'VDP Non-Guaranteed',
            features: [ 2, 3, 4, 5, 6, 7, 8, 9 ]
        },
        {
            id: 5,
            name: 'Full Facebook',
            features: [ 3, 4, 5, 6, 7, 8, 9 ]
        },
        {
            id: 6,
            name: 'Craigslist',
            features: [ 3, 7, 12, 13 ]
        },
        {
            id: 7,
            name: 'Facebook',
            features: [ 3, 4, 5, 6, 7, 8, 9 ]
        },
        {
            id: 8,
            name: 'Plus',
            features: [ 3, 4, 5, 6, 7, 8, 9 ]

        },
        {
            id: 9,
            name: 'Turnkey',
            features: [ 3, 4, 5, 6, 7, 8, 9 ]
        },
        {
            id: 10,
            name: 'Marketplace',
            features: [ 3, 4, 5 ]
        },
        {
            id: 11,
            name: 'Lite',
            features: [ 3, 4, 5, 6, 7, 8, 9 ]
        },
        {
            id: 12,
            name: 'Pro',
            features: [ 3, 4, 5, 6, 7, 8, 9 ]
        },
        {
            id: 13,
            name: 'Ultimate',
            features: [ 3, 4, 5, 6, 7, 8, 9, 10, 11, 13 ]
        },
        {
            id: 19,
            name: 'Marketplace',
            features: []
        },
        {
            id: 20,
            name: 'Marketplace+',
            features: []
        },
        {
            id: 21,
            name: 'Advertising',
            features: []
        },
        {
            id: 22,
            name: 'Advertising+',
            features: []
        },
        {
            id: 27,
            name: 'Advertising+', // Tiktok Advertising+
            features: []
        },
        {
            id: 28,
            name: 'Advertising+', // Snapchat Advertising+
            features: []
        },
        {
            id: 29,
            name: 'Advertising+', // Pinterest Advertising+
            features: []
        },
        {
            id: 30,
            name: 'AdvertisingLITE', // Facebook AdvertisingLITE
            features: []
        },
        {
            id: 31,
            name: 'AdvertisingLITE', // Tiktok AdvertisingLITE
            features: []
        },
        {
            id: 32,
            name: 'AdvertisingLITE', // Snapchat AdvertisingLITE
            features: []
        },
        {
            id: 33,
            name: 'AdvertisingLITE', // Pinterest AdvertisingLITE
            features: []
        },
        {
            id: 34,
            name: 'Advertising', // Tiktok Advertising
            features: []
        },
        {
            id: 35,
            name: 'Advertising', // Snapchat Advertising
            features: []
        },
        {
            id: 36,
            name: 'Advertising', // Pinterest Advertising
            features: []
        }
    ];

    const product = products.find(product => product.id === productId);

    if (!product) {
        return {
            id: productId,
            name: 'Product',
            features: []
        };
    }

    // Replace feature IDs with objects including their name and description
    product.features = product.features.map(feature => featureDetailsFromId(feature));

    return product;
}
