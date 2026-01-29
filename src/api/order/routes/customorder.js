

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
      path: '/customorders/orders',
      handler: 'customorder.myOrders',
      config: { auth: {} },
    },
    {
      method: 'PUT',
      path: '/customorders/:id/cancel',
      handler: 'customorder.cancelOrder',
      config: { auth: {} },
    },

  ],
};
