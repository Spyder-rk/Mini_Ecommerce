

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/customorders/place',
      handler: 'customorder.placeOrder',
      config: { auth: {} },
    },
    {
      method: 'GET',
      path: '/customorders',
      handler: 'customorder.myOrders',
      config: { auth: {} },
    },

  ],
};
