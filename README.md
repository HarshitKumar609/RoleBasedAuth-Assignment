# 🛒 Role-Based Product Management API

A backend REST API built with **Node.js, Express, MongoDB**, implementing **JWT authentication** and **role-based authorization**.
The system allows **users (sellers)** to create and manage products, while **admins** review and approve/reject products before they become public.

This project is designed to demonstrate **secure authentication**, **authorization**, and **real-world backend architecture**.

---

## 🚀 Features

### 🔐 Authentication & Authorization

- User registration and login using **JWT**
- Secure password hashing with **bcrypt**
- Role-based access control (`user`, `admin`)
- Protected routes using middleware

### 👤 User (Seller)

- Register & login
- Create a product with image upload
- Update product (resets status to `pending`)
- Delete own products
- View own product list

### 🛡️ Admin

- Login as admin (no public signup)
- View all **pending products**
- Approve products (make them public)
- Reject products with a rejection reason

### 🌍 Public

- View only **approved products**

### 🖼️ Image Upload

- Product images uploaded using **Multer**
- Stored securely on **Cloudinary**

---

## 🧠 Project Logic (Important)

- Products created by users are **not public by default**
- Every product starts with status: `pending`
- Admin approval is required before products become public
- If a seller edits an approved product, it goes back to `pending`
- This ensures **content moderation & privacy compliance**

---

## 🖥️ Basic Frontend (Supportive)

A **minimal frontend UI** is included only to demonstrate and interact with backend APIs.

### Purpose

- Validate authentication flow
- Test protected routes
- Demonstrate role-based behavior

### Features

- User registration & login
- JWT-based protected requests
- Create, update, delete products
- Display API success & error responses

### Tech Used

- React.js
- Fetch for API calls

> **Note:** The frontend is intentionally kept minimal.
> The primary focus of this assignment is **backend development, security, and role-based authorization**.

---

## 🏗️ Tech Stack

- **Node.js**
- **Express.js**
- **MongoDB + Mongoose**
- **JWT (jsonwebtoken)**
- **bcrypt**
- **Cloudinary**
- **Multer**
- **Postman (for API testing)**

---

## 📁 Project Structure

```
.
└── Backend/
    ├── config/
    │   └── db.js
    ├── controller/
    │   ├── productController.js
    │   └── userAuth.js
    ├── middleware/
    │   ├── authMiddleware.js
    │   ├── multer.js
    │   └── validate.js
    ├── model/
    │   ├── product.model.js
    │   └── user.model.js
    ├── public/
    │   └── temp
    ├── route/
    │   ├── productRoute.js
    │   └── userRoutes.js
    ├── scripts/
    │   └── createAdmin.js
    ├── utils/
    │   └── Cloudinary.js
    ├── validators/
    │   └── product.validator.js
    ├── .env
    └── index.js
```

---

## ⚙️ Environment Variables

Create a `.env` file in the root directory:

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

CLOUD_NAME=your_cloudinary_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

---

## 📦 Installation & Setup

```bash
# Clone repository
git clone https://github.com/your-username/your-repo-name.git

# Install dependencies
npm install

# Run server
npm run dev
```

---

## 👑 Admin Creation

Admin users are **not created via public signup**.

Run the script to create an admin manually:

```bash
node scripts/createAdmin.js
```

This follows **production-level security practices**.

---

## 🔗 API Routes Overview

### 🔐 Auth

- `POST /api/v1/auth/register` → Register user
- `POST /api/v1/auth/login` → Login user/admin

### 🛒 Products (Seller)

- `POST /api/v1/products` → Create product
- `GET /api/v1/products/my` → Get own products
- `PUT /api/v1/products/:id` → Update product
- `DELETE /api/v1/products/:id` → Delete product

### 🛡️ Admin

- `GET /api/v1/products/admin/pending` → View pending products
- `PUT /api/v1/products/admin/:id/approve` → Approve product
- `PUT /api/v1/products/admin/:id/reject` → Reject product

### 🌍 Public

- `GET /api/v1/products/public` → View approved products

---

## 🧪 API Testing

- A **Postman collection** is included in the `/postman` folder
- Import the collection into Postman to test all APIs easily

---

## 📈 Scalability Considerations

- Modular folder structure allows easy feature expansion
- JWT-based **stateless authentication** supports horizontal scaling
- Role-based middleware supports adding future roles
- Can be extended with:
  - **Redis** for caching frequent queries
  - **Load balancers** for high traffic
  - **Docker** for containerized deployment
  - **Microservices** (Auth & Product services separated)

---

## ✅ Assignment Focus Areas Covered

- JWT Authentication
- Role-Based Authorization
- Secure Admin Handling
- Real-world Product Approval Flow
- Clean Code Structure
- RESTful API Design
- Scalability considerations

---

## 📌 Notes

- No cart/payment system implemented intentionally
- Project focuses strictly on **authentication & authorization**
- Designed to be **scalable and production-ready**

---

## 👨‍💻 Author

**Harshit Singh**
Backend Developer Intern Applicant
