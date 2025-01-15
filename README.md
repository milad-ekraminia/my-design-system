# Soms React

Soms React is a modern React project designed to ---. This project leverages a robust tech stack for efficient state management, API interactions, form handling, and internationalization, all while maintaining high code quality through testing and linting.

## Features

- **Vite**: A fast development server and build tool for blazing-fast performance.
- **React 18**: The latest version of React for building UI components.
- **TypeScript**: Provides static typing to ensure code robustness.
- **React Query**: Efficient data fetching and caching.
- **Redux Toolkit**: Simplified state management.
- **Redux Persist**: State persistence across page reloads.
- **React Hook Form**: Lightweight form management.
- **Yup**: Schema validation for forms.
- **i18next**: Internationalization support.
- **React Router DOM**: Declarative routing.
- **Testing Library**: Ensures high-quality tests.

---

## Tech Stack

### Dependencies

- **@reduxjs/toolkit**: Advanced state management with minimal boilerplate.
- **@tanstack/react-query**: Handles server state with caching.
- **axios**: For HTTP requests.
- **i18next**: Core library for internationalization.
- **react-i18next**: React integration for i18next.
- **react-router-dom**: Declarative routing for SPA navigation.
- **react-hook-form**: Simplifies form handling.
- **redux-persist**: Enables persistence of the Redux state.
- **react-d3-tree**: Visualization of tree structures in React.
- **yup**: Schema validation library for React Hook Form.
- **resize-observer-polyfill**: Compatibility for ResizeObserver API.

### DevDependencies

- **vite**: Build tool and development server.
- **typescript**: Strongly typed language for JavaScript.
- **eslint**: Enforces consistent code quality.
- **sass**: Adds support for SCSS styles.
- **vitest**: A fast testing framework.
- **@testing-library/react**: Utilities for testing React components.
- **@hookform/resolvers**: Validation resolvers for React Hook Form.
- **@mswjs/data**: Mock API server for testing.
- **jsdom**: Browser-like environment for testing.
- **msw**: Mock Service Worker for API testing.

---

## Scripts

### Development

- `npm run dev`: Starts the development server.

### Build

- `npm run build`: Compiles the project for production.

### Testing

- `npm run test`: Runs unit tests.
- `npm run test:ui`: Launches a UI for testing.
- `npm run coverage`: Generates test coverage reports.

### Linting

- `npm run lint`: Lints the codebase.

### Preview

- `npm run preview`: Previews the production build.

---

## Directory Structure

```
├── src
│   ├── api          # API requests
│   ├── assetes      # images, styles, fonts
│   ├── components   # Pages, UI, Layout components
│   ├── hooks        # Custom hooks
│   ├── helpers      # Helper functions
│   ├── pages        # Page components for routing
│   ├── providers    # React Query, i18, persist providers
│   ├── schemas      # schemas for form validations
│   ├── store        # Redux store setup
│   ├── types        # Type definitions
├── public           # Static assets
├── vite.config.ts   # Vite configuration
└── tsconfig.json    # TypeScript configuration
```

---

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Run the development server**:

   ```bash
   npm run dev
   ```

3. **Build the project**:

   ```bash
   npm run build
   ```

4. **Run tests**:
   ```bash
   npm run test
   ```

---
