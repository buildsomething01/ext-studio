# Extensibility Studio

This is the source code for the Extensibility Studio, a platform for building and managing extensions for the UKG HCM suite.

## Prerequisites

Before you begin, ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/) (v16 or higher recommended)
- [npm](https://www.npmjs.com/) (usually comes with Node.js)

## Installation

1.  **Unzip the archive**: Extract the contents of the zip file to a folder on your computer.
2.  **Navigate to the project directory**:
    ```bash
    cd ext-studio
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```

## Running the Development Server

To start the development server:

```bash
npm run dev
```

This will start the application locally. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`).

## Building for Production

To create a production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

-   `src/`: Application source code
    -   `components/`: Reusable UI components
    -   `context/`: Application state management
    -   `data/`: Mock data and configuration
    -   `pages/`: Main application pages (Dashboard, Workbench, Registry, etc.)
-   `public/`: Static assets
-   `vite.config.js`: Vite configuration

## Support

If you encounter any issues during setup, ensure your Node.js version is compatible and try deleting `node_modules` and running `npm install` again.
