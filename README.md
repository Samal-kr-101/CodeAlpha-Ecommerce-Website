# 🛍️ ShopEase - Full Stack E-commerce Website

A modern **Full Stack E-commerce Web Application** developed as part of the **CodeAlpha Internship**. The project provides a seamless online shopping experience with user authentication, product management, and a responsive user interface.

---

## 🚀 Features

### Frontend

* Responsive UI
* Modern Navigation Bar
* Product Listing
* Product Details Page
* Search Functionality
* Shopping Cart
* User Login & Registration
* Toast Notifications
* Mobile-Friendly Design

### Backend

* RESTful APIs
* User Authentication (JWT)
* Password Encryption using bcrypt
* Protected Routes
* Product Management
* MongoDB Database Integration
* Error Handling Middleware

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript (ES6)
* Bootstrap 5
* Toastify JS
* Remix Icons

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (JSON Web Token)
* bcryptjs
* dotenv
* CORS

---

## 📂 Project Structure

```text
CodeAlpha-Ecommerce-Website/
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── images/
│   ├── index.html
│   ├── products.html
│   ├── product.html
│   ├── login.html
│   └── register.html
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/CodeAlpha-Ecommerce-Website.git
```

### 2. Navigate to the Project

```bash
cd CodeAlpha-Ecommerce-Website
```

---

## 💻 Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file and add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the server:

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

---

## 🌐 Frontend Setup

Open a new terminal and navigate to the frontend folder:

```bash
cd frontend
```

Run the project using **Live Server** or any local HTTP server.

Example:

```text
http://127.0.0.1:8080
```

---

## 📡 API Endpoints

### Authentication

| Method | Endpoint              | Description         |
| ------ | --------------------- | ------------------- |
| POST   | `/api/users/register` | Register a new user |
| POST   | `/api/users/login`    | Login user          |
| GET    | `/api/users/profile`  | Get user profile    |

### Products

| Method | Endpoint            | Description              |
| ------ | ------------------- | ------------------------ |
| GET    | `/api/products`     | Get all products         |
| GET    | `/api/products/:id` | Get product details      |
| POST   | `/api/products`     | Create a product (Admin) |

---

## 📸 Project Screenshots

Add screenshots of your application here.

Example:

* Home Page
* Products Page
* Product Details
* Login Page
* Register Page
* Shopping Cart

---

## 🎯 Future Improvements

* Wishlist
* Order Management
* Payment Gateway Integration
* Product Reviews
* Admin Dashboard
* User Profile Management

---

## 👨‍💻 Developed By

**Samal**

Developed as part of the **CodeAlpha Internship**.

---

## 📄 License

This project is developed for educational and internship purposes.
