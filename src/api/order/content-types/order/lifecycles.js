'use strict';

module.exports = {
    async afterCreate(event){
        try {
            const {result} = event;
            const user = result.user;
            if(!user || !user.email) return;

            await strapi.plugin('email').service('email').send({
                to:user.email,
                subject: "Order Confirmed!!!",
                text: `Your Order is confirmed, and will be delivered with in 5 days.
                Order Id: ${result.id}.
                 Thank you for shopping with us`,

                  html: `
                    <h3>Order Confirmed, and will be delivered with in 5 days</h3>
                    <p>Your order has been placed successfully.</p>
                    <p><b>Order ID:</b> ${result.id}</p>
                    <p>Thank you for shopping with us.</p>`
            })
        } catch (error) {
            strapi.log.error('Order email error', error)
        }
    },

// Email will be sent if order get cancelled////
    async afterUpdate(event){
        try {
            const{result, params} = event;

            if(params?.data?.orderStatus !== 'cancelled')return;
            const order = await strapi.entityService.findOne(
                'api::order.order',
                result.id,
                {
                    populate:['user']
                }
            );
            if(!order?.user || !order.user.email)return;

                await strapi.plugin('email').service('email').send({
                    to:order.user.email,
                    subject: 'Order Cancelled!!',
                    text: `Your Order has been cancelled.
                           Order Id: ${result.id}.
                           Got questions, Contact us!`,

                  html: `
                    <h3>Order Cancelled!!</h3>
                    <p>Your order has been cancelled successfully.</p>
                    <p><b>Order ID:</b> ${result.id}</p>
                    <p>Thank you for shopping with us.</br> Got questions, Contact Us.</p>`
                })
            

        } catch (error) {
            strapi.log.error('Order cancel email error', error)
        }
    }
}