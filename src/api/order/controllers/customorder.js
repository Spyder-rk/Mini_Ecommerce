// module.exports = {

//   async placeOrder(ctx) {
//     try {
//       const user = ctx.state.user;

//       // User cart fetch
//       const carts = await strapi.entityService.findMany(
//         'api::cart.cart',
//         {
//           filters: { user: user.id },
//         }
//       );

//       const cart = carts[0];

//       if (!cart) {
//         return ctx.badRequest('Cart not found');
//       }

//       //agar cart.items empty hai
//       let orderItems = cart.items;

//       if (!orderItems || orderItems.length === 0) {
//         orderItems = [];

//         if (cart.quantities) {
//           for (const productId in cart.quantities) {
//             const product = await strapi.entityService.findOne(
//               'api::product.product',
//               productId
//             );

//             if (!product) continue;

//             orderItems.push({
//               productId: product.id,
//               name: product.NameOfProduct || product.name,
//               price: product.price,
//               quantity: cart.quantities[productId],
//             });
//           }
//         }
//       }

//       //  creating order
//       const order = await strapi.entityService.create(
//         'api::order.order',
//         {
//           data: {
//             user: user.id,
//             cart: cart.id,
//             items: orderItems || [],
//             orderStatus: 'placed',
//           },
//         }
//       );

//       // clearing cart after orderPlaced
//       await strapi.entityService.update(
//         'api::cart.cart',
//         cart.id,
//         {
//           data: {
//             quantities: {},
//             items: [],
//           },
//         }
//       );

//       return ctx.send({
//         success: true,
//         message: 'Order placed successfully',
//         orderId: order.id,
//         items: order.items
//       });

//     } catch (error) {
//       ctx.internalServerError(error.message);
//     }
//   },


//   async myOrders(ctx) {
//   try {
//     const user = ctx.state.user;

//     const orders = await strapi.entityService.findMany(
//       'api::order.order',
//       {
//         filters: { user: user.id },
//         sort: { createdAt: 'desc' },
//       }
//     );

//     return ctx.send({
//       success: true,
//       orders,
//     });

//   } catch (error) {
//     ctx.internalServerError(error.message);
//   }
// }


// };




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

      let totalAmount = 0;

      // agar cart.items empty hai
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

            const quantity = cart.quantities[productId];
            
            //
            const itemTotal = product.price * quantity;
            totalAmount += itemTotal;
          

            orderItems.push({
              productId: product.id,
              name: product.NameOfProduct || product.name,
              price: product.price,
              quantity: quantity,
            });
          }
        }
      } else {
        // If orderItems already existed in cart, calculate total from them
        orderItems.forEach(item => {
           totalAmount += (item.price * item.quantity);
        });
      }

      // creating order
      const order = await strapi.entityService.create(
        'api::order.order',
        {
          data: {
            user: user.id,
            cart: cart.id,
            items: orderItems || [],
            totalAmount: totalAmount, 
            orderStatus: 'placed',
          },
          populate:['user'],
        }
      );

      

      //Email plug in attatched(email will be sent for placed orders)
      //attached by lifecycle




//  Reduce stock for ordered products
if (cart.quantities) {
  for (const productId in cart.quantities) {
    const qtyOrdered = cart.quantities[productId];

    const product = await strapi.entityService.findOne(
      'api::product.product',
      productId
    );

    if (!product) continue;

    const newStock = product.Stock - qtyOrdered;

    await strapi.entityService.update(
      'api::product.product',
      productId,
      {
        data: {
          Stock: newStock < 0 ? 0 : newStock,
        },
      }
    );
  }
}





      // clearing cart after orderPlaced
      await strapi.entityService.update(
  'api::cart.cart',
  cart.id,
  {
    data: {
      quantities: {},
      items: [],              
      products: { set: [] }   
    },
  }
);

      return ctx.send({
        success: true,
        message: 'Order placed successfully, will be delivered in 5 days',
        orderId: order.id,
        totalAmount: totalAmount,
        items: order.items
      });

    } catch (error) {
      ctx.internalServerError(error.message);
    }
  },

  //View Orders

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
  },



  //CANCEL ORDER/////////////////

  async cancelOrder(ctx){
    try {
      const user = ctx.state.user;
      const {id} = ctx.params;

      if(!user){
        return ctx.unauthorized('Login required')
      }

      const order = await strapi.entityService.findOne(
        'api::order.order',
        id,
        {
          populate:['user'],
        }
      );
      if(!order){
        return ctx.notFound('order not found')
      }

      if(order.user.id !== user.id){
        return ctx.forbidden('Access denied for wrong user')
      }

      //order status check(if not placed then no cancel)
      if(order.orderStatus !== 'placed' || order.orderStatus == 'delivered'){
        return ctx.badRequest('Order cancellation not allowed')
      }

      //Cancel Order
      const updatedOrder = await strapi.entityService.update(
        'api::order.order',
        id,
        {
          data:{
            orderStatus:'cancelled'
          }
        }
      );

      //restock after cancellation
      if(order.items && order.items.length > 0){
        for(const item of order.items){
          const product = await strapi.entityService.findOne(
            'api::product.product',
            item.productId
          );
          if(!product)continue;

          await strapi.entityService.update(
            'api::product.product',
            item.productId,
            {
              data:{
                Stock:product.Stock + item.quantity,
              }
            }
          )
        }
      }

      return ctx.send({
        success:true,
        message:'Order cancelled successfully',
        orderId:updatedOrder.id,
        orderStatus:updatedOrder.orderStatus
      });


    } catch (error) {
      ctx.internalServerError(error.message)
    }
  }
};
