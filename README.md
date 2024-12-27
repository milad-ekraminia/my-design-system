# Smart Operation Management System (SOMS) - Frontend

This repository contains the frontend implementation of the **Smart Operation Management System (SOMS)**. The project leverages **React**, **TypeScript**

---

## Table of Contents
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Running the Project](#running-the-project)
  - [Building the Project](#building-the-project)
- [Branching Strategy](#branching-strategy)
- [Pull Request Guidelines](#pull-request-guidelines)
- [Contributing](#contributing)
- [License](#license)

---

## Getting Started

### Prerequisites
Ensure you have the following tools installed on your machine:
- **Node.js** (version 16 or higher)
- **npm** or **yarn** (latest version recommended)

### Installation
1. Clone the repository:
   ```bash
   git clone https://AtollaSOMS@dev.azure.com/AtollaSOMS/AtollaSomsFrontend/_git/AtollaSomsFrontend
   ```
2. Navigate to the project directory:
   ```bash
   cd AtollaSomsFrontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

### Running the Project
Start the development server:
```bash
npm run dev
```

or

```bash
yarn dev
```

The application will be accessible at `http://localhost:5173/` by default.

### Building the Project
To create a production build:
```bash
npm run build
```

or

```bash
yarn build
```

The build files will be generated in the `dist` directory.

---

## Branching Strategy

All branches should follow the naming convention `issue-[ISSUE_NUMBER]` or `bugfix-[ISSUE_NUMBER]`.

### Example:
For an issue with the number `42`, create a branch named:
```bash
git checkout -b issue-42
```

## Pull Request Guidelines

1. Link the pull request to the corresponding task/issue in your project management tool.
2. Ensure your branch is up to date with the `test` branch before opening a pull request:
   ```bash
   git merge test
   ```
3. Add a meaningful title and description to your pull request, outlining the changes made.
4. Request at least one reviewer for your pull request.
5. Resolve any merge conflicts before finalizing the pull request.

---

## Contributing
We welcome contributions to the SOMS Frontend project! Please follow these steps to contribute:

1. Fork the repository.
2. Create a branch following the [branching strategy](#branching-strategy).
3. Commit your changes with descriptive messages.
4. Open a pull request and link it to the related issue.



