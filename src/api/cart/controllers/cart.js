// 'use strict';

// /**
//  * cart controller
//  */

// const { createCoreController } = require('@strapi/strapi').factories;

// module.exports = createCoreController('api::cart.cart');


////////////CUSTOM CONTROLLER For adding product to Cart///////////////

'use strict';

module.exports = {
  async addToCart(ctx) {
    try {
      // Logged-in user (JWT se (i.e bearer token se))
      const user = ctx.state.user;

      // Body se productId
      const { productId } = ctx.request.body;

      if (!productId) {
        return ctx.badRequest('productId is required');
      }

      // User's existing cart check
      const carts = await strapi.entityService.findMany(
        'api::cart.cart',
        {
          filters: { user: user.id },
          populate: ['products'],
        }
      );

      let cart = carts[0];

      // if  !existing cart, then create new cart
      if (!cart) {
        cart = await strapi.entityService.create('api::cart.cart', {
          data: {
            user: user.id,
            products: [productId],
            quantities: {
              [productId]: 1,
            },
          },
        });
      } 
      // If cart already available hai  then  update karo
      else {
        const quantities = cart.quantities || {};

        if (quantities[productId]) {
          // Product already hai, then quantity +1
          quantities[productId] += 1;
        } else {
          // New product add
          quantities[productId] = 1;
          cart.products.push(productId);
        }

        cart = await strapi.entityService.update(
          'api::cart.cart',
          cart.id,
          {
            data: {
              products: cart.products.map(p => p.id || p),
              quantities,
            },
          }
        );
      }

      //Success msg
      ctx.send({
        success: true,
        message: 'Product added to cart',
        cart,
      });

    } catch (error) {
      ctx.internalServerError(error.message);
    }
  },
};
