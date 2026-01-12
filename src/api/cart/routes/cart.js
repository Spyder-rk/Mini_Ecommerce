// 'use strict';

// /**
//  * cart router
//  */

// const { createCoreRouter } = require('@strapi/strapi').factories;

// module.exports = createCoreRouter('api::cart.cart');


//CUSTOM API ROUTES to Add Product to Cart///////////////////////////


'use strict';

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/cart/add',
      handler: 'cart.addToCart',
      config: {
        auth: {},   // 👈 FIX YAHI HAI
      },
    },
  ],
};

