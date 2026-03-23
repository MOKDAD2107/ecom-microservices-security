#  Micro-Service Security 

A full-stack microservices application with **Spring Boot**, **Angular 20**, and **Keycloak** for secure authentication and authorization.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Services](#services)
- [Security](#security)
- [Getting Started](#getting-started)
- [Screenshots](#screenshots)
- [Project Structure](#-project-structure)

---

## 🔍 Overview

This project is a secure application built with a microservices architecture. It demonstrates:

- **JWT-based authentication** via Keycloak
- **Role-based access control** (ADMIN / USER)
- **Inter-service communication** via OpenFeign
- **Angular 20 standalone components** with Keycloak Angular

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Angular Frontend                     │
│              (localhost:4200 — keycloak-angular)         │
└───────────────────────┬─────────────────────────────────┘
                        │  HTTP + Bearer Token
          ┌─────────────┴──────────────┐
          ▼                            ▼
┌─────────────────┐          ┌─────────────────┐
│ Inventory       │◄─Feign──►│ Order           │
│ Service         │          │ Service         │
│ (port 8085)     │          │ (port 8086)     │
└─────────────────┘          └─────────────────┘
          │                            │
          └─────────────┬──────────────┘
                        ▼
              ┌─────────────────┐
              │    Keycloak     │
              │  (port 8080)    │
              │ realm: ecom-app │
              └─────────────────┘
```

---

## 📦 Services

### 1. Inventory Service (port 8085)
Manages the product catalog.

**Endpoints:**
```
GET  /api/products        → List all products (requires ADMIN role)
GET  /api/products/{id}   → Get product by ID
GET  /api/auth            → Get current authenticated user info
```

### 2. Order Service (port 8086)
Manages customer orders. Communicates with Inventory Service via Feign to enrich order data with product details.

**Endpoints:**
```
GET  /api/orders          → List all orders (requires USER role)
GET  /api/orders/{id}     → Get order details by ID
```

### 3. Angular Frontend (port 4200)
Single Page Application with role-based navigation.

**Routes:**
```
/products         → Product list    (ADMIN only)
/customers        → Customer list   (USER only)
/orders           → Order list      (USER only)
/orders-details/{id} → Order details (USER only)

```

---

## 🔐 Security

### Keycloak Configuration
- **Realm:** `ecom-app-ang`
- **Client:** `ang-test`
- **Grant Type:** Authorization Code Flow with PKCE

### Roles
| Role | Access |
|---|---|
| `ADMIN` | Products management |
| `USER` | Orders and Customers |

### JWT Flow
```
1. User visits Angular app
2. Keycloak redirects to login page
3. After login, Keycloak issues JWT token
4. Angular stores token and sends it as Bearer in all HTTP requests
5. Spring Boot validates token against Keycloak JWKS endpoint
6. Access granted based on realm roles in JWT
```

---

## 🚀 Getting Started

### 1. Start Keycloak
```bash
cd keycloak-26.x.x/bin
./kc.bat start-dev        # Windows
./kc.sh start-dev         # Linux/Mac
```

Configure in Keycloak admin console (`http://localhost:8080`):
- Create realm: `ecom-app-ang`
- Create client: `ang-test` with Standard Flow + Direct Access Grants
- Create roles: `ADMIN`, `USER`
- Create users and assign roles
- Set Valid redirect URIs: `http://localhost:4200/*`
- Set Web origins: `http://localhost:4200`

### 2. Start Inventory Service
```bash
cd Inventory-Service
./mvnw spring-boot:run
# Runs on http://localhost:8085
```

### 3. Start Order Service
```bash
cd Order-Service
./mvnw spring-boot:run
# Runs on http://localhost:8086
```

### 4. Start Angular Frontend
```bash
cd ecom-app-ang
npm install
ng serve
# Runs on http://localhost:4200
```
---

## 📸 Screenshots

### Login Page (ADMIN)
><img src="imgs/user2login.png">
### Products Page (ADMIN)
> <img src="imgs/user2page.png">
### Orders Page (ADMIN)
> <img src="imgs/orderuser2.png">
### Orders Details Page (ADMIN)
> <img src="imgs/orderdetailsuser2.png">
### Login Page (USER)
> <img src="imgs/user1.png">
### Orders Page (USER)
> <img src="imgs/user1page.png">

### Order Details Page
> <img src="imgs/user1orderdetails.png">
---

## 📁 Project Structure

```
Micro-Service_Security/
├── Inventory-Service/          
│   └── src/main/java/
│       ├── entities/          
│       ├── repository/         
│       ├── security/          
│       └── web/ 
│              
│
├── Order-Service/              
│   └── src/main/java/
│       ├── entities/           
│       ├── model/              
│       ├── repository/
│       ├── interceptors/
│       ├── restclients/        
│       ├── security/           
│       └── web/                
│
└── ecom-app-ang/               
    └── src/app/
        ├── guards/             
        ├── ui/
        │   ├── products/       
        │   ├── customers/      
        │   ├── orders/         
        │   ├── orders-details/ 
        │     
        ├── app.config.ts
        ├── app.ts
        ├── app.html           
        ├── app.css
        └── app-routing-module.ts 

```
---

