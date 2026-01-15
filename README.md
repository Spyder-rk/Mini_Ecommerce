# 🛒 Mini E-Commerce Backend Project

A simple **E-commerce backend application** built using **Strapi** and **Node.js** to understand real-world backend development concepts such as authentication, REST APIs, cart management, and order processing.

This project focuses only on **backend logic** and API workflows.

---

##  Project Objective

To build a mini E-commerce backend system that demonstrates:

- JWT-based user authentication
- Product management using APIs
- Cart as a temporary workspace
- Order placement with snapshot-based storage

---

##  Tech Stack


| Runtime: Node.js 
| Backend/CMS: Strapi 
| Database: MySQL 
| DB Tool: MySQL Workbench
| API Testing: Postman
| Authentication: JWT |
| Environment: Local

---

## 🔑 Core Features

### 👤 User Module
- User registration
- User login
- JWT-based authentication

---

### 📦 Product Module
- Create product
- View product list
- View single product
- Update product
- Delete product

---

### 🛒 Cart Module
- Add product to cart
- Remove product from cart
- View cart items
- Cart stores product and quantity temporarily

---

### 🧾 Order Module
- Place order
- Order stores a **snapshot** of purchased items (product + quantity)
- Cart is cleared after order placement
- View user orders

---

## 🧠 Project Architecture (Important)

- **Cart** is treated as a **temporary workspace**
- **Order** is treated as a **permanent record**
- Orders store a **snapshot of items** instead of live product relations  
  (to preserve historical accuracy even if product data changes later)

---

## 🔐 Authentication

Protected APIs require a JWT token.



---

## 🧪 API Testing

- All APIs are tested using **Postman**
- A Postman collection is maintained for:
  - Auth
  - Product
  - Cart
  - Order

---

## ⚙ Environment Setup

Create a `.env` file with the following variables:

DATABASE_HOST=localhost
DATABASE_PORT=3306
DATABASE_NAME=mini_ecommerce
DATABASE_USERNAME=root/custom user
DATABASE_PASSWORD=your_password


---

## ▶ How to Run the Project

1. Install dependencies
```bash
npm install

#Start the Strapi server

npm run develop


#Open Admin Panel

http://localhost:1337/admin


#📘 Learning Outcomes

Understanding RESTful API design

JWT authentication flow

Cart vs Order lifecycle

Snapshot-based order storage

Backend architecture using Strapi

---
## API END-POINTS ## -----

YOU CAN CHECK IF ANY CHANGES OR CHANGES IN PERMISSION IN YOUR STRAPI User&Permission plugin

AUTH through token generated during registration(by Bearer-Token). Except view product all the servies aur api should need authentication.

1.USER REGISTRATION:    POST: /api/auth/local/register
   BODY: JSON: { "username": "your_uder",
   "email": "youremail",
   "password": "your_password"}

#this will create a jwt token which will be used in cart and order for auth of the user


2.ADD PRODUCT:    POST:   /api/products
    BODY:(in JSON):  {
  "data": {
    "NameOfProduct": "product name",
    "Description": "description of product",
    "Price": amout here,
    "Stock": number of stock here,
    "Category": "type of product" } }




3.VIEW PRODUCT: GET:  /api/products


4.ADD TO CART: POST:  /api/customcart/add
   BODY(in JSON):  {
  "productId": here the id of the product 
}


5.VIEW CART:  GET:   /api/customcart



6.REMOVE FROM CART:   DELETE:   /api/customcart/remove?productId=write the id of product



7.ORDER PLACE:  POST: /api/customorders/place



8.VIEW PLACED ORDER:  GET:   /api/customorders



### When you use custom router/controller/services create another file dont place your code in the default file, It will override the default APIs.




 




