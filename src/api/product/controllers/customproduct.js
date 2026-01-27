'use strict';

const { filter } = require("../../../../config/middlewares");

module.exports = {
  async accessType(ctx) {
    try {
      // products Fetch
      const {search} = ctx.query;
      const isNumber = !isNaN(Number(search)); //it required because for number sql dont understand NaN so
      const products = await strapi.entityService.findMany('api::product.product', {
        sort: { createdAt: 'desc' },

        // filters: search ? {
        //   NameOfProduct:{
        //     $containsi: search,
        //   },
         
        // } : {}     //yeh ek filter keliye hai
        

        filters: search ?
        {
          $or: [
            {
              NameOfProduct:{$containsi: search},
            },
            {
              Description:{$containsi: search},
            },
            {
              Category:{$containsi: search},
            },
            
            ...(isNumber ?
               [{id:{$eq:Number(search)} },
                // {price:{$eq:Number(search)}}  ////price  should match exact value otherwise not showing anything
               ] : [])   // specific id search is not available here, search for global.
            
          ]
        } : {},



      });

      if(search && products.length === 0){
        return ctx.badRequest(`No products found for "${search}"`)
      }

      // identifying user
      const user = ctx.state.user;
      const auth = ctx.state.auth;

      let isAdmin = false;

      // if User Login hai aur Role Super Admin hai
      if (user && user.role && user.role.name === 'Super Admin') {
        isAdmin = true;
      }
 
      // if User Login hai aur Role Admin hai
      if (user && user.role && user.role.name === 'Admin') {
        isAdmin = true;
      }

      // if API Token use ho raha hai
      if (auth && auth.strategy && auth.strategy.name === 'api-token') {
        isAdmin = true;
      }
      
      // if Admin, then show every detail
      if (isAdmin === true) {
        return ctx.send({
          success: true,
          message: "Access granted for Admin",
          data: products
        });
      }

      // If normal user, then limited data shown
      const limitedData = products.map((product) => {
        return {
          id: product.id,
          NameOfProduct: product.NameOfProduct || product.name, 
          Description: product.Description || "No description", 
          price: product.price, // stock is hidden for normal user
        };
      });

      return ctx.send({
        success: true,
        message: "Accessed by User",
        data: limitedData
      });

    } catch (error) {
      return ctx.internalServerError("Error: " + error.message);
    }
  }
};