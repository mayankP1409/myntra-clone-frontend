# Myntra Clone – Full-Stack E-commerce Application

A full-stack e-commerce web application inspired by Myntra, built using React, Redux Toolkit, Node.js and Express.js. This project focuses on building a shopping experience with product browsing, search, filtering, product details, wishlist and shopping bag functionality.

> **Project Status:** Work in Progress 🚧  
> New features and improvements are being added as I continue developing the application.

## Features

- **Product Listing:** Browse products displayed on the home page.
- **Category Filtering:** Filter products by category, subcategory and product type.
- **Search:** Search products and view search suggestions.
- **Product Details:** View individual product information.
- **Shopping Bag:** Add and remove products from the shopping bag.
- **Wishlist:** Manage products in your wishlist.
- **Backend API:** Fetch products, retrieve individual products and add new products.
- **Pagination:** Retrieve products in manageable pages.

## Tech Stack

**Frontend**
- React.js
- JavaScript
- Redux Toolkit
- React Redux
- React Router
- CSS
- Vite

**Backend**
- Node.js
- Express.js
- REST API

**Data Storage**
- JSON file-based product storage

**Tools**
- Git
- GitHub
- VS Code

## Project Structure

```text
9-Myntra Clone/
│
├── 2-actual-backend/
│   ├── app.js
│   ├── data/
│   │   └── items.js
│   ├── items.json
│   └── package.json
│
├── 3-myntra-react-clone/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── routes/
│   │   ├── store/
│   │   ├── utils/
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mayankP1409/myntra-clone-frontend.git
cd myntra-clone-frontend
```

### 2. Start the Backend

Open a terminal:

```bash
cd 2-actual-backend
npm install
npm start
```

The backend server runs at:

```text
http://localhost:8080
```

### 3. Start the Frontend

Open another terminal from the project root:

```bash
cd 3-myntra-react-clone
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## API Endpoints

Base URL: `http://localhost:8080`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/items` | Retrieve products |
| GET | `/items/:id` | Retrieve a product by ID |
| POST | `/items` | Add a new product |

### Product Filtering and Pagination

The products endpoint supports query parameters:

- `category`
- `subcategory`
- `product_type`
- `search`
- `page`
- `limit`

Example:

```text
GET /items?category=Women&page=1&limit=10
```

## Screenshots

Screenshots of the application will be added here as development progresses.

## Future Improvements

- Improve the UI and responsiveness.
- Add more products and product categories.
- Improve search and filtering functionality.
- Implement user authentication.
- Integrate a database instead of JSON file storage.
- Improve shopping bag and wishlist functionality.
- Add checkout and payment functionality.

## Learning Outcomes

Through this project, I am working on improving my understanding of:

- Building reusable React components.
- Managing application state using Redux Toolkit.
- Connecting a React frontend with a Node.js and Express backend.
- Designing and consuming REST APIs.
- Implementing product filtering, searching and pagination.
- Organizing and maintaining a full-stack application using Git and GitHub.

## Author

**Mayank Pandya**

- GitHub: [@mayankP1409](https://github.com/mayankP1409)
- LinkedIn: [Mayank Pandya](https://linkedin.com/in/mayank-pandya-3012542b9)

---

⭐ If you find this project interesting, feel free to explore the repository!
