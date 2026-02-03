module.exports = ({ env }) => ({

  email: {
    provider: 'nodemailer',
    providerOptions: {
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: env('EMAIL_USERNAME'),
        pass: env('EMAIL_PASSWORD'),
      },
    },
    settings: {
      defaultFrom: 'no-reply@mini-ecommerce.com',
      defaultReplyTo: 'support@mini-ecommerce.com',
    },
  },


    'users-permissions':{
      config:{
        jwt: {
          expiresIn: '2d'
        }
      }
    }
  
});
