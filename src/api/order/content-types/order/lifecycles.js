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
    }
}