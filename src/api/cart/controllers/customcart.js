

module.exports = {


  // ADD TO CART
  async addToCart(ctx) {
  try {
    const user = ctx.state.user;              //Ye JWT middleware ne pehle hi set kar diya hota hai. isme user.id, user.username, user.email hota hai. agar user login nahi hota toh undefined hota
    
    const { productId, quantity } = ctx.request.body;
    const qtyToAdd = quantity && quantity > 0 ? quantity : 1;

    if (!productId) {
      return ctx.badRequest('productId is required');
    }


    // product fetch
const product = await strapi.entityService.findOne(
  'api::product.product',
  productId
);

if (!product) {
  return ctx.badRequest('Product not found');
}

if (product.Stock <= 0) {
  return ctx.badRequest('Product is out of stock');
}




    const carts = await strapi.entityService.findMany(
      'api::cart.cart',
      {
        filters: { user: user.id },
        populate: { products: true },
      }
    );

    let cart = carts[0];

    if (!cart) {
      // CREATE
      cart = await strapi.entityService.create('api::cart.cart', {
        data: {
          user: user.id,
          products: {
            set: [productId],
          },
          quantities: {
            [productId]: qtyToAdd,
          },
        },
      });
    } else {
      // UPDATE
      const quantities = cart.quantities || {};

      quantities[productId] = (quantities[productId] || 0) + qtyToAdd;

      const existingProductIds = cart.products.map(p => p.id);

      cart = await strapi.entityService.update(
        'api::cart.cart',
        cart.id,
        {
          data: {
            products: {
              set: existingProductIds.includes(productId)
                ? existingProductIds
                : [...existingProductIds, productId],
            },
            quantities,
          },
        }
      );
    }

    ctx.send({
      success: true,
      message: 'Product added to cart',
    });

  } catch (error) {
    ctx.internalServerError(error.message);
  }
},


  // VIEW CART

//   async viewCart(ctx) {
//     try {
//       const user = ctx.state.user;

//       const carts = await strapi.entityService.findMany(
//         'api::cart.cart',
//         {
//           filters: { user: user.id },
//           populate: { products: true },
//         }
//       );

//       let cart = carts[0];

//       return ctx.send({
//         data: cart
//       })

//  } catch (error) {
//       ctx.internalServerError(error.message);
//     }
//   },


  // VIEW CART
  async viewCart(ctx) {
    try {
      const user = ctx.state.user;


      const carts = await strapi.entityService.findMany(
        'api::cart.cart',
        {
          filters: { user: user.id },
          populate: { products: true }, 
        }
      );

      let cart = carts[0];

      
      if (!cart) {
        return ctx.send({ data: null });
      }


      if (cart.products && cart.products.length > 0) {
        
        cart.products = cart.products.map((product) => {
          return {
            id: product.id,
            // Sirf yeh sab fields user ko dikhengi
            NameOfProduct: product.NameOfProduct || product.name,
            price: product.price,
            Description: product.Description || "No description",
            image: product.image || null,
          };
        });
      }

      
      return ctx.send({
        data: cart
      });

    } catch (error) {
      ctx.internalServerError(error.message);
    }
  },


// REMOVE FROM CART
// async removeFromCart(ctx) {
//     try {
//       const user = ctx.state.user;
//       const productId = ctx.request.productId;

//       if (!productId) {
//         return ctx.badRequest('productId is required');
//       }

//       const carts = await strapi.entityService.findMany(
//         'api::cart.cart',
//         { filters: { user: user.id } }
//       );

//       const cart = carts[0];

//       if (!cart || !cart.quantities || !cart.quantities[productId]) {
//         return ctx.send({
//           success: true,
//           message: 'Product not in cart',
//         });
//       }

//       const quantities = cart.quantities;

//       // quantity minus
//       quantities[productId] -= 1;

//       // agar 0 ho gaya toh key delete
//       if (quantities[productId] <= 0) {
//         delete quantities[productId];
//       }

//       await strapi.entityService.update(
//         'api::cart.cart',
//         cart.id,
//         {
//           data: { quantities },
//         }
//       );

//       ctx.send({
//         success: true,
//         message: 'Product removed from cart',
//       });

//     } catch (error) {
//       ctx.internalServerError(error.message);
//     }
//   },






async removeFromCart(ctx) {
  try {
    const user = ctx.state.user;

    const productId = ctx.query.productId;

    if (!productId) {
      return ctx.badRequest('productId is required');
    }

    const carts = await strapi.entityService.findMany(
      'api::cart.cart',
      { filters: { user: user.id } }
    );

    const cart = carts[0];

    if (!cart || !cart.quantities || !cart.quantities[productId]) {
      return ctx.send({
        success: true,
        message: 'Product not in cart',
      });
    }

    const quantities = cart.quantities;
    quantities[productId] -= 1;

    if (quantities[productId] <= 0) {
      delete quantities[productId];
    }

    await strapi.entityService.update(
      'api::cart.cart',
      cart.id,
      { data: { quantities } }
    );

    ctx.send({
      success: true,
      message: 'Product removed from cart',
    });

  } catch (error) {
    ctx.internalServerError(error.message);
  }
}

};   