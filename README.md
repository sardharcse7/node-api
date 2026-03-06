# E-Commerce API

A RESTful API for managing products, built with Node.js, Express, and MySQL.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express 5
- **Database:** MySQL

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- [MySQL](https://www.mysql.com/) server running locally

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd node-ecommerce-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up the database

Create a MySQL database named `ecommerce` and a `products` table:

```sql
CREATE DATABASE IF NOT EXISTS ecommerce;

USE ecommerce;

CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  price DECIMAL(10, 2) NOT NULL
);
```

### 4. Configure database connection

Update `config/db.js` with your MySQL credentials if they differ from the defaults:

| Field    | Default     |
|----------|-------------|
| host     | `127.0.0.1` |
| user     | `root`       |
| password | *(empty)*    |
| database | `ecommerce`  |

### 5. Start the server

```bash
node server.js
```

The server runs at **http://localhost:3000**.

## API Endpoints

All endpoints are prefixed with `/api`.

| Method | Endpoint           | Description           | Request Body            |
|--------|--------------------|-----------------------|-------------------------|
| GET    | `/api/products`     | Get all products      | —                       |
| GET    | `/api/products/:id` | Get a product by ID   | —                       |
| POST   | `/api/products`     | Add a new product     | `{ "name", "price" }`   |
| PUT    | `/api/products/:id` | Update a product      | `{ "name", "price" }`   |

### Example Requests

**Add a product:**

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name": "Laptop", "price": 999.99}'
```

**Get all products:**

```bash
curl http://localhost:3000/api/products
```

**Get a product by ID:**

```bash
curl http://localhost:3000/api/products/1
```

**Update a product:**

```bash
curl -X PUT http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"name": "Gaming Laptop", "price": 1299.99}'
```

## Project Structure

```
node-ecommerce-api/
├── config/
│   └── db.js                 # MySQL database connection
├── controllers/
│   └── productController.js  # Product route handlers
├── routes/
│   └── productRoutes.js      # API route definitions
├── server.js                 # App entry point
├── package.json
└── .gitignore
```

## License

ISC
