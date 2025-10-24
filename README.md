# Swida Assignment - Order Management System

A Vue.js application for managing delivery orders with waypoints. This project demonstrates a modern frontend architecture with TypeScript, state management, and mock API integration.

## 🚀 Setup Instructions

### Prerequisites

- **Node.js**: Version 20.19.0 or higher (or >=22.12.0)
- **npm**: Comes with Node.js

### Installation Steps

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd swida-assignment
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173` (or the URL shown in your terminal)

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run type-check` - Run TypeScript type checking
- `npm run lint` - Run ESLint with auto-fix
- `npm run format` - Format code with Prettier

## 🔧 Mock API Choice and Setup Guide

### Mock API Technology

This project uses **vite-plugin-mock** for API mocking, which provides:

- **Zero-configuration**: Works out of the box with Vite
- **Hot reload**: Mock files update automatically during development
- **TypeScript support**: Full type safety for mock responses
- **Real HTTP simulation**: Uses actual HTTP requests/responses

### Mock API Configuration

The mock API is configured in `vite.config.ts`:

```typescript
viteMockServe({
  mockPath: 'src/mock',
  watchFiles: true,
  enable: true,
  logger: true,
})
```

### Mock API Endpoints

The application includes the following mock endpoints in `src/mock/orders/orders.ts`:

| Method   | Endpoint          | Description               |
| -------- | ----------------- | ------------------------- |
| `POST`   | `/orders/get`     | Get paginated orders list |
| `GET`    | `/order?id={id}`  | Get single order by ID    |
| `POST`   | `/orders/create`  | Create new order          |
| `PUT`    | `/orders/update`  | Update existing order     |
| `DELETE` | `/orders?id={id}` | Delete order by ID        |

### Mock Data Structure

The mock includes sample orders with:

- Order numbers (0, 1, 2)
- Customer names (John Doe, Jane Doe, Jim Doe)
- Timestamps
- Waypoints (pickup and delivery locations)

### Mock API Features

- **Pagination**: Supports page-based pagination with configurable items per page
- **Error Handling**: Returns appropriate HTTP status codes (404, 409, 400)
- **Data Persistence**: In-memory storage that persists during development session
- **Validation**: Checks for duplicate order numbers and validates JSON input

## 📋 Assumptions and Decisions

### Technical Decisions

1. **Vue 3 with Composition API**
   - Modern Vue.js approach for better TypeScript integration
   - Improved performance and developer experience

2. **TypeScript**
   - Full type safety across the application
   - Better IDE support and error catching

3. **Pinia for State Management**
   - Modern replacement for Vuex
   - Better TypeScript support and simpler API

4. **Tailwind CSS**
   - Utility-first CSS framework for rapid UI development
   - Consistent design system

5. **Vite**
   - Fast build tool and development server
   - Native ES modules support

### Architecture Decisions

1. **Modular Structure**
   - Feature-based organization (`modules/`)
   - Shared components and utilities (`shared/`)
   - Clear separation of concerns

2. **Service Layer Pattern**
   - Centralized API communication (`services/`)
   - Reusable HTTP client with error handling
   - Type-safe request/response models

3. **Component Composition**
   - Reusable UI components (`shared/components/`)
   - Feature-specific components in modules
   - Consistent component API

### Business Logic Assumptions

1. **Order Management**
   - Orders have unique order numbers
   - Each order has pickup and delivery waypoints
   - Orders can be created, read, updated, and deleted

2. **Waypoint Types**
   - Only two types: `pickup` and `delivery`
   - Each waypoint has an address and unique ID

3. **Pagination**
   - Default 5 items per page
   - Page-based navigation
   - Automatic redirect to last page when current page is empty

4. **Data Validation**
   - Order numbers must be unique
   - Required fields: order number, customer name, date
   - Waypoints are optional but validated when present

## 🏃‍♂️ How to Run the App

### Development Mode

1. **Start the development server**

   ```bash
   npm run dev
   ```

2. **Access the application**
   - Open `http://localhost:5173` in your browser
   - The app will automatically reload when you make changes

### Production Build

1. **Build the application**

   ```bash
   npm run build
   ```

2. **Preview the production build**
   ```bash
   npm run preview
   ```

### Application Features

#### Home Page (`/`)

- View all orders in a paginated table
- Navigate between pages
- Create new orders
- Edit existing orders
- Delete orders

#### Create Order Page (`/create-order`)

- Form to create new orders
- Add/remove waypoints dynamically
- Select waypoint types (pickup/delivery)
- Form validation and error handling

#### Edit Order Page (`/edit-order/:id`)

- Pre-populated form with existing order data
- Same functionality as create order
- Update existing orders
- Maintain order number uniqueness

### Development Tools

- **Vue DevTools**: Browser extension for debugging Vue components
- **TypeScript**: Full type checking with `npm run type-check`
- **ESLint**: Code linting with `npm run lint`
- **Prettier**: Code formatting with `npm run format`

### Troubleshooting

1. **Port already in use**
   - Vite will automatically suggest an alternative port
   - Or specify a port: `npm run dev -- --port 3000`

2. **TypeScript errors**
   - Run `npm run type-check` to see detailed error messages
   - Ensure all imports are properly typed

3. **Mock API not working**
   - Check that `vite-plugin-mock` is properly configured
   - Verify mock files are in the correct location (`src/mock/`)

## 📁 Project Structure

```
src/
├── assets/           # Global styles and assets
├── mock/             # Mock API definitions
│   └── orders/       # Order-related mock endpoints
├── modules/          # Feature modules
│   ├── home/         # Home page and orders table
│   └── order/        # Order management
│       ├── createorder/  # Create order functionality
│       └── editorder/    # Edit order functionality
└── shared/           # Shared utilities and components
    ├── components/   # Reusable UI components
    ├── router/       # Vue Router configuration
    ├── services/     # API services and HTTP client
    ├── store/        # Pinia store definitions
    └── utils/        # Utility functions
```

## 🛠️ Technologies Used

- **Vue 3** - Progressive JavaScript framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **Pinia** - State management
- **Vue Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **vite-plugin-mock** - Mock API server
- **ESLint** - Code linting
- **Prettier** - Code formatting
