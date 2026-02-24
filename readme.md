# Java Learning Hub 2026

A modern, comprehensive Java learning roadmap built with React, TypeScript, and Tailwind CSS. This project provides a structured path for mastering Java, from core fundamentals to the modern ecosystem.

## 🚀 Getting Started

Follow these instructions to get the project up and running on your local machine.

### Prerequisites

- **Node.js**: Version 18.0.0 or higher
- **npm**: Version 9.0.0 or higher (or `pnpm`)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd java_learning_site
    ```

2.  **Install dependencies:**
    Due to a peer dependency conflict with a specific Vite plugin, use the `--legacy-peer-deps` flag:
    ```bash
    npm install --legacy-peer-deps
    ```
    *Note: If you are using **pnpm**, you can simply run `pnpm install` as it handles the included patches automatically.*

### 🛠️ Development

To start the development server with hot-module replacement (HMR):

```bash
npm run dev
```

The application will be available at **`http://localhost:3000`**.

### 🏗️ Production

To build the project for production and start the server:

1.  **Build both client and server:**
    ```bash
    npm run build
    ```

2.  **Start the production server:**
    ```bash
    npm start
    ```
    *This uses `cross-env` to ensure environment variables are set correctly across Windows, macOS, and Linux.*

## 📁 Project Structure

- `client/src`: Frontend React application.
- `server/index.ts`: Simple Express server for production hosting.
- `shared/`: Constants and utilities shared between client and server.
- `dist/`: Generated build files (after running `npm run build`).

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite, Wouter (Routing), Lucide React (Icons).
- **Styling:** Tailwind CSS 4, Framer Motion (Animations), Radix UI (Components).
- **Backend:** Node.js, Express.
- **Build Tools:** Vite, esbuild, cross-env.

## 📝 License

MIT
