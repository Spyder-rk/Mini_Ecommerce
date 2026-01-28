module.exports = {
  routes: [
    {
      method: 'GET',
      path: '/custom-products', 
      handler: 'customproduct.accessType', // Syntax: Filename.FunctionName
      config: {
policies:[]
        // auth: true, // Isse 'false' rakha hai taaki bina login wale bhi dekh sakein. 
                     // Agar sirf login walon ke liye chahiye, then we have to remove this line.
      },
    },
    {
      method: 'DELETE',
      path: '/custom-products/:id', 
      handler: 'customproduct.deleteProduct', // Syntax: Filename.FunctionName
      config: {
      auth: {}
        
      },
    },
    {
      method: 'PUT',
      path: '/custom-products/:id/productUpdate', 
      handler: 'customproduct.updateProduct', // Syntax: Filename.FunctionName
      config: {
      auth: {}
        
      },
    },
  ],
};