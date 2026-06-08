# ?? SASS Design System

A reusable React design system for building consistent applications with a shared component library, layout primitives, styling tokens, hooks, and scaffolding.

---

## ?? Table of Contents

1. [Tech Stack](#-tech-stack)
2. [Project Structure](#-project-structure)
3. [Getting Started](#-getting-started)
4. [Core Concept](#-core-concept)
5. [Component Library](#-component-library)
6. [Style System](#-style-system)
7. [Testing](#-testing)
8. [Contributing](#-contributing)

---

## ?? Tech Stack

- React 19
- TypeScript
- Vite
- SCSS/Sass
- Redux Toolkit
- TanStack Query
- React Router DOM
- Vitest
- React Testing Library

---

## ?? Project Structure

```
src/
+-- assets/
�   +-- fonts/
�   +-- icons/
�   +-- images/
�   +-- styles/
+-- components/
�   +-- layouts/
�   +-- ui/
+-- hooks/
+-- helpers/
+-- providers/
+-- routes/
+-- services/
+-- store/
+-- types/
+-- validations/
+-- definitions/
+-- language/
+-- lib/
+-- i18n.ts
+-- main.tsx
+-- protected-routes.tsx
```

---

## ?? Getting Started

### Prerequisites

- Node.js >= 18.x
- pnpm >= 10.8.0

### Installation

```bash
pnpm install
```

### Running the Application

```bash
pnpm dev
pnpm build
pnpm preview
pnpm test
pnpm coverage
pnpm lint
```

---

## ?? Core Concept

This repository is a design system that provides reusable UI components, shared layout patterns, typed utilities, and scaffolding for React applications.

Primary focus areas:

- `src/components/ui/` for shared UI primitives
- `src/components/layouts/` for reusable layout containers
- `src/hooks/` for reusable logic
- `src/helpers/` for utility functions
- `src/store/` for state management patterns
- `src/language/` for localization
- `src/routes/` for navigation configuration

---

## ?? Component Library

Import reusable UI components from the shared UI entrypoint:

```tsx
import {
  Button,
  Input,
  Modal,
  Table,
  Toast,
  Loader,
  Tabs,
} from "@/components/ui";
```

### Components in `src/components/ui/`

The `src/components/ui/` folder contains reusable UI building blocks organized by category:

- `accordion/`
- `button/`
- `cards/`
- `charts/`
- `detail-key-value-list/`
- `drawer/`
- `dropdown/`
- `excel-table/`
- `global-header/`
- `input/`
- `loader/`
- `modal-wrapper/`
- `notification/`
- `skeleton/`
- `status-stepper/`
- `stepper/`
- `Table/`
- `tabs/`
- `toast/`
- `tooltip/`
- `tree-chart/`
- `user-avatar/`

#### Example component groups

- Inputs: `Input`, `Checkbox`, `RadioInput`, `SelectInput`, `MultiSelectInput`, `DateInput`, `Toggle`, `TextArea`, `FileUploader`
- Layout & controls: `Drawer`, `Modal`, `Tooltip`, `Tabs`, `Stepper`, `StatusStepper`, `DetailKeyValueList`
- Data display: `Table`, `TableHeader`, `TableRow`, `Pagination`, `ColumnSelector`
- Feedback: `Loader`, `Spinner`, `SkeletonLoader`, `Toast`, `Notification`
- Charts: `AreaChart`, `ColumnChart`, `PieChart`, `DonutChart`, `TreeMap`

#### Usage guidance

- Use the central barrel export in `src/components/ui/index.ts` for consistent imports.
- Keep shared UI components generic and reusable across features.
- Add new exports to `src/components/ui/index.ts` when creating reusable UI primitives.

---

## ?? Style System

Use SCSS and shared theme tokens for consistent styling.

- Global styles and tokens are in `src/assets/styles/`.
- Co-locate component styles with components when needed.
- Prefer variables and mixins for spacing, color, and typography.

---

## ?? Testing

- `pnpm test` runs unit tests.
- `pnpm coverage` generates coverage reports.
- Use React Testing Library for UI component tests.

---

## ?? Contributing

- Keep components generic and reusable.
- Add TypeScript types for new props and utilities.
- Document new UI exports in `src/components/ui/`.
- Follow existing folder and naming conventions.
- Keep business logic outside shared UI primitives.
