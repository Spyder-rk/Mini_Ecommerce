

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

      //  creating order
      const order = await strapi.entityService.create(
        'api::order.order',
        {
          data: {
            user: user.id,
            cart: cart.id,      // relation of cart with user(One to one)
            items: cart.items || [],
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
      });

    } catch (error) {
      ctx.internalServerError(error.message);
    }
  },

};
