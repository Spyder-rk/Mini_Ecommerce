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
  ],
};