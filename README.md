# E-Commerce Frontend

A responsive React storefront and ERP-style management interface for the E-Commerce REST API. It provides public shopping experiences, authentication flows, customer account management, checkout, and role-based administration for products, orders, inventory, users, reports, coupons, brands, categories, and reviews.

## Features

### Customer Storefront

- Browse the home page, categories, brands, products, and product details.
- Search and filter products by category, brand, price, and sorting options.
- View product reviews and submit or manage customer reviews.
- Add products to the cart and update item quantities.
- Add, edit, and remove delivery addresses.
- Apply coupons and proceed through the checkout flow.
- Pay by cash or initiate Stripe Checkout through the backend.
- Save and manage a wishlist.
- Track orders and view order details.
- Register, log in, recover a password, verify an OTP, and reset passwords.

### ERP Administration

- Dashboard with sales and operational KPIs.
- Product, category, subcategory, brand, coupon, and review management.
- Order monitoring, order details, and status management.
- Inventory management and sales reporting.
- User management and role-based access.
- Audit log review.
- Excel export support for applicable management reports and tables.

## Tech Stack

- React 19
- Vite 8
- React Router DOM 7
- Redux and Redux Thunk
- Axios
- Tailwind CSS 4
- Framer Motion
- Embla Carousel
- Lucide React
- React Hot Toast
- Zod
- XLSX
- ESLint

## Architecture

The frontend follows a page/component/custom-hook structure:

- **Pages:** Route-level screens for storefront, authentication, customer account, and administration.
- **Components:** Reusable layout, store, cart, checkout, product, review, and ERP UI components.
- **Custom Hooks:** Reusable view logic for products, categories, authentication, cart, wishlist, and reviews.
- **Redux Actions:** Async API operations and application commands.
- **Redux Reducers:** Feature state for authentication, catalog, cart, orders, reports, coupons, users, and other resources.
- **API Base Client:** Shared Axios instance with cookie support for authentication.

The application uses Browser Router and wraps the route tree with Redux `Provider`. Public routes share the main storefront layout, while protected customer and ERP routes use dedicated layouts and role checks.

## Routes

### Public Store

| Route | Purpose |
|---|---|
| `/` | Home page |
| `/all-category` | Category catalog |
| `/all-brands` | Brand catalog |
| `/products` | Product shop and filters |
| `/products/:id` | Product details |
| `/all-reviews` | Public reviews |
| `/cart` | Shopping cart |
| `/login` | Customer login |
| `/signup` | Registration |
| `/forgot-password` | Password recovery request |
| `/verify-code` | OTP verification |
| `/reset-password` | Password reset |

### Customer Account

| Route | Purpose |
|---|---|
| `/account/orders` | Customer order history |
| `/account/orders/:id` | Customer order details |
| `/account/wishlist` | Saved products |
| `/account/addresses` | Address book |
| `/account/profile` | Profile settings |
| `/account/change-password` | Password change |
| `/order/checkout` | Checkout |

### ERP Administration

The `/admin` section is available to authenticated users with the `admin` or `manager` role.

| Route | Purpose |
|---|---|
| `/admin/dashboard` | Dashboard and KPIs |
| `/admin/orders` | Order management |
| `/admin/orders/:id` | Order details |
| `/admin/products` | Product management |
| `/admin/reviews` | Review management |
| `/admin/reports` | Sales reports |
| `/admin/categories/main` | Main categories |
| `/admin/categories/sub` | Subcategories |
| `/admin/brands` | Brand management |
| `/admin/coupons` | Coupon management |
| `/admin/inventory` | Inventory management |
| `/admin/users` | User and role management |
| `/admin/logs` | Audit logs |
| `/admin/profile` | Administrator profile |

## API Integration

The shared Axios instance is configured in `src/Api/baseURL.js`.

During local development it is configured to connect to:

```text
http://localhost:8000
```

The API base URL must include the backend origin only. Frontend requests normally use API paths such as:

```text
/api/v1/products
/api/v1/cart
/api/v1/orders
```

Credentials are enabled with `withCredentials: true`, allowing the Axios client to send the backend authentication cookie.

For deployment, create or update `frontend/.env` and set `VITE_BASE_URL` to the deployed backend origin:

```dotenv
VITE_BASE_URL=https://your-api-domain.example
```

Restart the Vite development server after changing environment variables. Only variables prefixed with `VITE_` are exposed to the browser.

The deployed frontend and backend must use compatible CORS and cookie settings. Authentication cookies require the correct `Secure`, `SameSite`, and cross-origin configuration for production.

## Prerequisites

- Node.js 20 or newer
- npm
- The E-Commerce backend running locally or a deployed backend URL
- MongoDB and backend environment configuration for full application data

## Installation And Running

From the frontend directory:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server normally starts at:

```text
http://localhost:5173
```

Start the backend on port `8000` first so that the storefront can retrieve live API data. Swagger API documentation is available from the backend at:

```text
http://localhost:8000/api-docs
```

## Available Scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Project Structure

```text
frontend/
├── public/                  # Static public assets
├── src/
│   ├── Api/                 # Axios API client
│   ├── Config/              # Frontend configuration
│   ├── Pages/               # Route-level pages
│   ├── Redux/
│   │   ├── Actions/         # API calls and thunk actions
│   │   ├── Reducers/        # Redux feature reducers
│   │   ├── Store.js         # Redux store setup
│   │   └── Type.js          # Action type constants
│   ├── components/
│   │   ├── Admin/           # ERP management interfaces
│   │   ├── Auth/            # Route protection
│   │   ├── Cart/            # Cart UI
│   │   ├── Checkout/        # Checkout UI
│   │   ├── Custom-Hook/     # Feature custom hooks
│   │   ├── Home/            # Storefront sections
│   │   ├── Products/        # Catalog and product UI
│   │   ├── Review/          # Review UI
│   │   ├── User/            # Customer account UI
│   │   └── Utility/         # Shared navigation and layout UI
│   ├── hooks/               # Additional hooks
│   ├── lib/                 # Shared utilities
│   ├── App.jsx              # Route configuration
│   └── main.jsx             # React entry point
├── components.json          # shadcn/base component configuration
├── vite.config.js
└── package.json
```

## Authentication And Authorization

On startup, the application requests the logged-in user state from the backend. A `ProtectedRoute` component prevents unauthorized access and redirects users according to authentication and role rules.

- Guest-only pages require the user to be logged out.
- Customer routes require authentication.
- ERP routes require authentication with the `admin` or `manager` role.
- The JWT is sent through the backend HTTP-only cookie flow with Axios credentials enabled.

Do not store sensitive authentication data or backend secrets in frontend environment variables or source files.

## Production Build

Build the application:

```bash
cd frontend
npm run build
```

The generated static assets are placed in `frontend/dist/`. Deploy the contents to a static host or reverse-proxy server and configure the host to rewrite all application routes to `index.html` for React Router.

Example SPA rewrites:

- `/products/123` -> `/index.html`
- `/account/orders` -> `/index.html`
- `/admin/dashboard` -> `/index.html`

Before deployment:

1. Set the production API URL in `src/Api/baseURL.js`.
2. Confirm backend CORS origins match the deployed frontend origin.
3. Confirm cookie and HTTPS settings for cross-origin authentication.
4. Use the production backend URL for Stripe redirects and webhooks.

## Author

**Anas Mostafa** | Full-Stack Developer
