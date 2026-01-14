module.exports = {

  async placeOrder(ctx) {
    try {
      const user = ctx.state.user;

      // User cart fetch
      const carts = await strapi.entityService.findMany(
        'api::cart.cart',
        {
          filters: { user: user.id },
        }
      );

      const cart = carts[0];

      if (!cart) {
        return ctx.badRequest('Cart not found');
      }

      //agar cart.items empty hai
      let orderItems = cart.items;

      if (!orderItems || orderItems.length === 0) {
        orderItems = [];

        if (cart.quantities) {
          for (const productId in cart.quantities) {
            const product = await strapi.entityService.findOne(
              'api::product.product',
              productId
            );

            if (!product) continue;

            orderItems.push({
              productId: product.id,
              name: product.NameOfProduct || product.name,
              price: product.price,
              quantity: cart.quantities[productId],
            });
          }
        }
      }

      //  creating order
      const order = await strapi.entityService.create(
        'api::order.order',
        {
          data: {
            user: user.id,
            cart: cart.id,
            items: orderItems || [],
            orderStatus: 'placed',
          },
        }
      );

      // clearing cart after orderPlaced
      await strapi.entityService.update(
        'api::cart.cart',
        cart.id,
        {
          data: {
            quantities: {},
            items: [],
          },
        }
      );

      return ctx.send({
        success: true,
        message: 'Order placed successfully',
        orderId: order.id,
        items: order.items
      });

    } catch (error) {
      ctx.internalServerError(error.message);
    }
  },


  async myOrders(ctx) {
  try {
    const user = ctx.state.user;

    const orders = await strapi.entityService.findMany(
      'api::order.order',
      {
        filters: { user: user.id },
        sort: { createdAt: 'desc' },
      }
    );

    return ctx.send({
      success: true,
      orders,
    });

  } catch (error) {
    ctx.internalServerError(error.message);
  }
}


};
