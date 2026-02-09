E-Commerce Backend API
1. Project Overview

This is a full-featured E-Commerce backend API built with Node.js, Express, and MongoDB. It supports user authentication, product management, order processing, file uploads, and Stripe payments with webhook handling.

Features:

User registration and login with JWT authentication

Role-based access control

Product CRUD and search with text search

Cursor-based pagination

Order placement with stock management

Stripe payments with webhook integration

File uploads for products

Aggregation pipelines for analytics

Transactions for order processing

2. System Architecture
Frontend / Client
        |
        v
   Node.js + Express API
        |
   Controllers -> Services -> Models (Mongoose)
        |
        v
    MongoDB Atlas (Database)


Models/Collections: Users, Products, Orders, Payments, etc.

Middlewares: Authentication, Error Handling

Routes: RESTful API endpoints

3. Collection Diagrams

Users

_id, name, email, password, role, createdAt, updatedAt

Products

_id, name, description, price, category, stock, image, createdAt, updatedAt

Orders

_id, userId, items[], totalAmount, status, createdAt, updatedAt

Payments

_id, orderId, status, amount, paymentMethod, createdAt, updatedAt