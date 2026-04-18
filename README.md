Urban Farming Backend API

A RESTful Backend API built using Express.js, Prisma ORM, and PostgreSQL for managing an Urban Farming Marketplace.

This system supports multiple user roles, vendor certification workflows, product management, rental services, order processing, and community interaction.

🚀 Tech Stack
Framework: Express.js
ORM: Prisma
Database: PostgreSQL
Authentication: JWT (JSON Web Token)
Architecture: Modular Class-Based Design
📁 Project Structure
urban-farming-backend/

├── prisma/
│   └── schema.prisma
│
├── src/
│
│   ├── config/
│   │   └── db.js
│
│   ├── modules/
│   │
│   │   ├── auth/
│   │   ├── users/
│   │   ├── vendors/
│   │   ├── produce/
│   │   ├── rental/
│   │   ├── orders/
│   │   ├── community/
│   │   └── certifications/
│
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   └── error.middleware.js
│
│   ├── routes/
│   │   └── index.js
│
│   ├── utils/
│   │   ├── ApiError.js
│   │   ├── ApiResponse.js
│   │   └── pagination.js
│
│   └── server.js
│
├── .env.example
├── .gitignore
├── package.json
└── README.md
## User Roles

The system supports three types of users:

Role	Description
ADMIN	Manages users, vendors, certifications, and orders
VENDOR	Adds produce, rental spaces, submits certification
CUSTOMER	Browses produce, places orders, creates community posts
## Authentication

The API uses JWT authentication.

All protected routes require:

Authorization: Bearer <token>
## Core Features
## Authentication
Register user
Login user
JWT token generation
Endpoints
POST /api/auth/register
POST /api/auth/login
## Users Module

Handles:

Get current user profile
Update profile
Admin user management
Endpoints
GET /api/users/me
PATCH /api/users/me

GET /api/users
GET /api/users/:id
PATCH /api/users/:id/status

Supports:

Pagination
Search
Filtering by role and status
## Vendor Module

Handles:

Vendor profile creation
Vendor approval
Vendor management
Endpoints
POST /api/vendors
GET /api/vendors
PATCH /api/vendors/:id/approve

Supports:

Filtering by location
Certification status
## Produce Module

Handles:

Add produce
View produce
Update produce
Delete produce
Endpoints
POST /api/produce
GET /api/produce
GET /api/produce/:id
PATCH /api/produce/:id
DELETE /api/produce/:id

Supports:

Search by name
Filter by category
Price range filtering

Example:

GET /api/produce?search=tomato&category=vegetable&minPrice=10&maxPrice=50
## Rental Module

Handles:

Create rental spaces
View rental spaces
Filter rental spaces
Endpoints
POST /api/rentals
GET /api/rentals

Supports:

Location filtering
Availability filtering

Example:

GET /api/rentals?location=Dhaka&availability=true
## Order Module

Handles:

Create order
Customer orders
Vendor orders
Admin order management
Endpoints
POST /api/orders

GET /api/orders/customer
GET /api/orders/vendor
GET /api/orders

PATCH /api/orders/:id/status

Features:

Transaction-safe order creation
Automatic stock reduction
## Community Module

Handles:

Create posts
View posts
Search posts
Endpoints
POST /api/community
GET /api/community

Supports:

GET /api/community?search=farming

## Certification Module

Handles:

Vendor certification submission
Admin approval/rejection workflow
Endpoints
POST /api/certifications
GET /api/certifications

PATCH /api/certifications/:id/approve
PATCH /api/certifications/:id/reject