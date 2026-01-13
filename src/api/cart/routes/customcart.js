

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/customcart/add',
      handler: 'customcart.addToCart',
      config: {
        auth: {},
      },
    },
    {
      method: 'GET',
      path: '/customcart',
      handler: 'customcart.viewCart',
      config: {
        auth: {},
      },
    },
        {
      method: 'DELETE',
      path: '/customcart/remove',
      handler: 'customcart.removeFromCart',
      config: {
        auth: {},
      },
    }
  ],
};
//cusotm-cart.js