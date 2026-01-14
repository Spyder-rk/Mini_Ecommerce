

module.exports = {
  routes: [
    {
      method: 'POST',
      path: '/customorders/place',
      handler: 'customorder.placeOrder',
      config: { auth: {} },
    },
  ],
};
