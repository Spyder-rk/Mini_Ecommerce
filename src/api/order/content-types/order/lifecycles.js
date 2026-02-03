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
                Order Id: ${result.id}.</br>
                Total Amount: ${result.totalAmount}
                 Thank you for shopping with us`,

                  html: `
                   <div style="font-family: Arial, sans-serif; background-color: #fff8e1; padding: 20px;">
  <div style="max-width: 520px; margin: 0 auto; background-color: #ffffff; padding: 24px; border-radius: 6px; border-top: 6px solid #fbc02d; box-shadow: 0 2px 6px rgba(0,0,0,0.1);">
    
    <h3 style="color: #f9a825; margin-top: 0; margin-bottom: 12px;">
      YAY!! Order Confirmed !!!
    </h3>

    <p style="font-size: 14px; color: #333333; margin: 8px 0;">
      Your order has been placed successfully and will be delivered within <b>5 days</b>.
    </p>

    <p style="font-size: 14px; color: #333333; margin: 8px 0;">
      <b>Order ID:</b> ${result.id}
    </p>

    <p style="font-size: 14px; color: #333333; margin: 8px 0;">
      <b>Total Amount:</b> ₹${result.totalAmount}
    </p>

    <hr style="border: none; border-top: 1px solid #f0f0f0; margin: 18px 0;">

    <p style="font-size: 13px; color: #555555; line-height: 1.5;">
      Thank you for shopping with us.<br>
      We truly appreciate your trust.
    </p>

    <p style="font-size: 12px; color: #888888; margin-top: 20px;">
      If you have any questions, feel free to contact our support team.
    </p>

  </div>
</div> `
            })
        } catch (error) {
            strapi.log.error('Order email error', error)
        }
    },

// Email will be sent if order get cancelled////
    async afterUpdate(event){
        try {
            const{result, params} = event;

            const newStatus = params?.data?.orderStatus;
            if(!newStatus)return;

            const order = await strapi.entityService.findOne(
                'api::order.order',
                result.id,
                {
                    populate:['user']
                }
            );
            if(!order?.user || !order.user.email)return;



            if(newStatus == 'cancelled'){

                await strapi.plugin('email').service('email').send({
                    to:order.user.email,
                    subject: 'Order Cancelled!!',
                    text: `Your Order has been Cancelled.
                           Order Id: ${result.id}.</br>
                           Total Amount: ${result.totalAmount} will be refunded to your bank A/C.
                           Thank you for shopping with us. Got questions, Contact Us`,

                  html: `
                    <div style="font-family: Arial, sans-serif; background-color: #fdecea; padding: 20px;">
  <div style="max-width: 520px; margin: 0 auto; background-color: #ffffff; padding: 22px; border-radius: 6px; border-top: 6px solid #e53935; box-shadow: 0 2px 6px rgba(0,0,0,0.1);">
    
    <h3 style="color: #c62828; margin-top: 0;">
      Order Cancelled!!
    </h3>

    <p style="font-size: 14px; color: #333333;">
      Oops!!  Your order has been Cancelled successfully.
    </p>

    <p style="font-size: 14px; color: #333333;">
      <b>Order ID:</b> ${result.id}
    </p>

    <p style="font-size: 13px; color: #555555; line-height: 1.5;">
      Thank you for shopping with us.</br> Got questions, Contact Us.
    </p>

  </div>
</div>`
                })
            }

            /////////EMAIL FOR SHIPPED ORDERS/////////

            // if(newStatus == 'shipped'){

            //     await strapi.plugin('email').service('email').send({
            //         to:order.user.email,
            //         subject: 'Order Shipped!!',
            //         text: `Your Order has been Shipped.
            //                Order Id: ${result.id}.</br>
            //                You can track your order in the App`,

            //       html: `
            //         <h3>Order Shipped!!</h3>
            //         <p>Yay!!  Your order has been Shipped successfully.</p>
            //         <p><b>Order ID:</b> ${result.id}</p>
            //         <p>You can also track your order in the app.</p>`
            //     })
            // }


            


            if(newStatus == 'delivered'){

                await strapi.plugin('email').service('email').send({
                    to:order.user.email,
                    subject: 'Order Delivered!!',
                    text: `Your Order has been delivered.
                           Order Id: ${result.id}.
                           Thank you for shooping with us.`,

                  html: `
                    <div style="font-family: Arial, sans-serif; background-color: #e8f5e9; padding: 20px;">
  <div style="max-width: 520px; margin: 0 auto; background-color: #ffffff; padding: 22px; border-radius: 6px; border-top: 6px solid #2e7d32; box-shadow: 0 2px 6px rgba(0,0,0,0.1);">
    
    <h3 style="color: #2e7d32; margin-top: 0;">
      Order Delivered!!
    </h3>

    <p style="font-size: 14px; color: #333333;">
      Wow!!  Your order has been delivered successfully.
    </p>

    <p style="font-size: 14px; color: #333333;">
      <b>Order ID:</b> ${result.id}
    </p>

    <p style="font-size: 13px; color: #555555; line-height: 1.5;">
      Thank you for shopping with us.</br> Please share your shopping experience with us.
    </p>

  </div>
</div>`
                })
            }

        } catch (error) {
            strapi.log.error('Order cancel email error', error)
        }
    }
}