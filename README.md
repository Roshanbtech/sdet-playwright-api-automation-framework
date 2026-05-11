
---

````md
<h1 align="center">
  <img src="https://playwright.dev/img/playwright-logo.svg" width="40" valign="middle" />
  Playwright API Automation Framework
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="35" valign="middle" />
</h1>

<p align="center">
  Scalable API Automation Framework using Playwright + TypeScript
</p>

---

# 📌 Project Overview

A scalable and modular API automation framework built using Playwright and TypeScript for validating REST APIs in a structured SDET-style architecture.

This framework is designed with real-world automation principles including:

- Service-based API architecture
- Reusable request/response utilities
- Centralized validation layer
- Data-driven testing approach
- Environment-based configuration
- Tag-based execution (Smoke / Regression / Negative)
- Logging and debugging support
- CI/CD-ready structure

The framework is built using public mock APIs like:

- https://fakestoreapi.com

Used for practicing:
- CRUD operations
- Auth validation
- Data integrity checks
- Negative testing scenarios

---

# ⚙️ Tech Stack

- TypeScript
- Playwright
- Node.js
- dotenv
- Winston Logger
- REST APIs (FakeStore API / Mock APIs)
- Git & GitHub

---

# 📁 Project Structure

```text
playwright-api-automation-framework/
│
├── framework/
│   ├── config/           # Environment configuration
│   ├── constants/        # Status codes, endpoints
│   ├── fixtures/         # Dependency injection (services)
│   ├── services/         # API service layer (Auth, Product, Cart, User)
│   ├── setup/            # Global setup
│   ├── types/            # TypeScript interfaces
│   ├── utils/            # Logger, helpers, response parser
│   └── validators/       # API assertion logic
│
├── test-data/            # JSON request payloads
│   ├── auth/
│   ├── products/
│   ├── carts/
│   └── users/
│
├── tests/
│   └── api/
│       ├── auth/
│       ├── products/
│       ├── carts/
│       └── users/
│
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── .env
````

---

# 🔄 Framework Flow

```
Test File
   ↓
Fixtures Layer (inject services)
   ↓
Service Layer (API calls)
   ↓
Response Helper (parse response)
   ↓
Validators (assertions)
   ↓
Logger (execution tracking)
```

---

# 🧪 API Testing Strategy

## Tags Used

| Tag         | Purpose                  |
| ----------- | ------------------------ |
| @smoke      | Critical API validation  |
| @regression | Full CRUD workflows      |
| @negative   | Invalid / edge scenarios |

---

## Execution Examples

```bash
npx playwright test --grep @smoke
npx playwright test --grep @regression
npx playwright test --grep @negative
```

---

# 🌐 API Modules Covered

## 🔐 Auth API

* Valid login
* Invalid login

## 📦 Products API

* Get all products
* Get single product
* Create product
* Update product
* Patch product
* Delete product
* Negative payload validation

## 🛒 Carts API

* Get all carts
* Get single cart
* Create cart
* Update cart
* Delete cart

## 👤 Users API

* Get users
* Get single user
* Create user
* Update user
* Delete user

---

# ⚠️ Negative Testing Notes

This framework includes intentional negative test scenarios.

However, since we use mock APIs like [Fake Store API](https://fakestoreapi.com):

* Some invalid payloads may still return `201 Created`
* This is due to lack of backend validation in mock APIs

Example invalid payload:

```json
{
  "title": "",
  "price": "invalid"
}
```

Instead of `400 Bad Request`, API may still accept it.

✔ This behavior is documented and handled in tests.

---

# 🚀 Features

* Modular service-based architecture
* Reusable API validators
* Centralized response handling
* JSON-driven test data
* Type-safe API responses
* Tag-based test execution
* Structured logging system
* Environment-based configuration
* CI/CD ready framework structure

---

# ▶️ How to Run

## Install Dependencies

```bash
npm install
```

## Run All Tests

```bash
npx playwright test
```

## Run Smoke Tests

```bash
npx playwright test --grep @smoke
```

## Run Regression Tests

```bash
npx playwright test --grep @regression
```

## Run Negative Tests

```bash
npx playwright test --grep @negative
```

---

# 🌍 Environment Setup

Create `.env` file:

```env
BASE_URL=https://fakestoreapi.com
```

---

# 📊 Future Enhancements

* CI/CD integration (GitHub Actions / Jenkins)
* Allure reporting
* Schema validation (AJV / Zod)
* API authentication token manager
* Database validation layer
* Parallel execution optimization
* UI + API hybrid framework integration

---

# 👨‍💻 Author

Roshan Reji
SDET | API Automation | Playwright | TypeScript Framework Developer
