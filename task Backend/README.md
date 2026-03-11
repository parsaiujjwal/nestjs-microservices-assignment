# Backend – Microservices (NestJS)

## Overview

This backend is built using **NestJS Microservices architecture**.
It contains two services:

* **Product Service** (TCP Microservice)
* **Order Service** (HTTP API + Microservice Client)

The Order Service communicates with the Product Service using **NestJS TCP transport**.

---

## Tech Stack

* NestJS
* Node.js
* TypeScript
* NestJS Microservices (TCP)

---

## Project Structure

```
backend
│
├── product-service
│   ├── src
│   │   ├── product
│   │   │   ├── product.controller.ts
│   │   │   ├── product.service.ts
│   │   │   └── product.entity.ts
│   │   └── main.ts
│
└── order-service
    ├── src
    │   ├── order
    │   │   ├── order.controller.ts
    │   │   ├── order.service.ts
    │   │   └── order.module.ts
    │   └── main.ts
```

---

## Services

### Product Service

Runs as a **TCP microservice** and exposes message patterns:

| Pattern       | Description            |
| ------------- | ---------------------- |
| createProduct | Creates a product      |
| getProducts   | Returns all products   |

Products are stored in **memory (array)** for demo purposes.

---

### Order Service

Runs as an **HTTP API** and communicates with Product Service using **ClientProxy**.

Example flow:

```
Client → Order API → Product Microservice → Response
```

---

## Installation

Clone the repository:

```
git clone <repository-url>
```

Navigate to backend:

```
cd backend
```

Install dependencies:

```
npm install
```

---

## Running the Services

### Start Product Service

```
cd product-service
npm run start
```

Runs on:

```
TCP PORT: 4001
```

---

### Start Order Service

```
cd order-service
npm run start
```

Runs on:

```
HTTP PORT: 3001
```

---

## Testing APIs

### Create Product

```
POST http://localhost:3001/test/create-product
```

Body:

```
{
 "name": "Laptop",
 "price": 50000,
 "description": "Gaming Laptop"
}
```

---

### Get All Products

```
POST http://localhost:3001/test/all-products
```

---

Body:

```
{
 "id": "product-id"
}
```

---

## Architecture Flow

```
Postman / Client
      │
      ▼
Order Service (HTTP API)
      │
      │ TCP Communication
      ▼
Product Service (Microservice)
```

---

## Notes

* Products are stored **in memory** (no database used).
* Microservices communicate using **NestJS TCP transport**.
* This architecture demonstrates **service-to-service communication**.
