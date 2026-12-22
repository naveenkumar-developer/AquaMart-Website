
# AquaMart – Seafood E-Commerce Platform

AquaMart is a full-stack seafood e-commerce platform that allows customers to browse seafood products, manage their shopping cart, place orders, and make payments online.

The platform includes a customer-facing website and a protected admin panel for managing products, categories, orders, and other store operations.

## Features

### Customer Website
- Responsive and modern e-commerce website
- Browse seafood products
- Product search and category filtering
- Product sorting and pagination
- Product details
- Shopping cart management
- Customer authentication
- Checkout and order placement
- Razorpay payment integration
- Online payment using Razorpay test mode

### Admin Panel
- Protected admin dashboard
- Dashboard overview
- Product management
- Create, update, and delete products
- Activate and deactivate products
- Category management
- Create, update, and delete categories
- Order management
- Update order status
- Payment and order overview

### Backend
- REST API using Node.js and Express.js
- MongoDB database integration
- Mongoose models and schemas
- Authentication and authorization
- Protected admin routes
- Product and category APIs
- Order and payment APIs
- Razorpay payment verification

## Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- JavaScript
- Axios
- Razorpay Checkout

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Razorpay Payment Gateway


## Installation and Setup

### Prerequisites

Make sure the following are installed:

- Node.js
- npm
- MongoDB or MongoDB Atlas
- Git

### 1. Clone the Repository

### FRONTEND 
```bash
git clone https://github.com/naveenkumar-developer/AquaMart-Website.git
```
### BACKEND 
```bash
git clone https://github.com/naveenkumar-developer/AquaMart-Backend.git
```



### 3. Install Packages

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file inside the frontend directory.

```env
VITE_API_URL=http://localhost:8000/api
VITE_RAZORPAY_KEY_ID=rzp_test_RXHZqnYxkbkpfy
```

### 5. Run the Frontend

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

## Backend Setup




### 7. Install Packages

```bash
npm install
```

### 8. Configure Backend Environment Variables

Create a `.env` file inside the backend directory.

Configure your MongoDB connection string, JWT secret, Razorpay credentials, and other backend environment variables required by the application.

Example:

```env
PORT=8000
MONGO_URI=mongodb://localhost:27017/Aquamart
JWT_SECRET=f4cf794ad7326b8af58d723b630b76cee5059114853af04bcc0bb478c7a476af50ff62b35e3189eb08de6a1f3d79111090464e0fd6b77f94f3db335e4276e5aa
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
RAZORPAY_KEY_ID=rzp_test_RXHZqnYxkbkpfy
RAZORPAY_KEY_SECRET=YYLOQYrpoD7FUU1JlZ80StsU
ADMIN_EMAIL = admin@aquamart.com
ADMIN_PASSWORD = AquaAdmin@123
```
### 9. Run the Seeder

```bash
npm run seed:admin
```

### 9. Run the Backend

```bash
npm run dev
```

The backend API will run at:

```text
http://localhost:8000
```

## Payment Gateway

AquaMart integrates Razorpay for online payments.

The application supports Razorpay test mode for payment testing and demonstration.

### Test Payment Setup

1. Create a Razorpay account.
2. Enable Test Mode.
3. Generate Razorpay test API credentials.
4. Configure the Razorpay credentials in the backend `.env` file.
5. Configure the Razorpay public Key ID in the frontend `.env` file.
6. Run the frontend and backend.
7. Place a demo order and complete the test checkout.






Make sure MongoDB is connected and the environment variables are configured correctly before starting the application.

## Completed Features

- Customer-facing e-commerce website
- Protected admin panel
- Product listing and product details
- Product search, filtering, sorting, and pagination
- Shopping cart functionality
- Customer authentication
- Checkout and order placement
- Razorpay payment integration
- Product CRUD operations
- Category CRUD operations
- Product activation and deactivation
- Admin dashboard
- Order management
- Order status updates
- Backend REST APIs
- MongoDB database integration
- Authentication and protected routes
- Responsive frontend interface

## Known Limitations

- Razorpay payment demonstration uses test mode credentials.
- Live payment processing requires production Razorpay credentials and configuration.
- MongoDB must be available and correctly configured.
