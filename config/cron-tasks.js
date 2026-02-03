'use strict';

module.exports = {
    udateOrderToShipped: {
        task: async({strapi}) =>{
            const orders = await strapi.entityService.findMany(
                'api::order.order',{
                filters:{
                    orderStatus: 'placed'
                },}
            );

            //updating status to shipped
            for (const order of orders){
                await strapi.entityService.update(
                    'api::order.order',
                    order.id,
                    {
                        data:{
                            orderStatus: 'shipped'
                        },
                    }
                );
            }
            // console.log("Your order has been shipped");
            
            
        },
        options: {
            rule: "*/59 * * * * *",
        },
    },
    udateOrderToDelivered: {
        task: async({strapi}) =>{
            const orders = await strapi.entityService.findMany(
                'api::order.order',{
                filters:{
                    orderStatus: 'shipped'
                },}
            );

            //updating status to delivered
            for (const order of orders){
                await strapi.entityService.update(
                    'api::order.order',
                    order.id,
                    {
                        data:{
                            orderStatus: 'delivered'
                        },
                    }
                );
            }
            // console.log("Your order has been delivered");
            
            
        },
        options: {
            rule: "0 */2 * * * *",
        },
    }
}