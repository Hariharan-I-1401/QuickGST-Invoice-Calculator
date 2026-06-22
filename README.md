# QuickGST Calculator

A premium, simple, and lightning-fast invoice and GST calculator. Built with modern web technologies and refined motion design, QuickGST delivers an elevated, frictionless digital experience.

## ✨ Features

*   **Interactive GST Calculation**: Instantly add items, specify quantities, and calculate GST (configurable percentage) with real-time total updates.
*   **Dual Theme Experiences**: 
    *   **Light Mode**: Features a clean, sweeping, abstract wind tunnel background (`DigitalLoomBackground`).
    *   **Dark Mode**: Features a deeply realistic starfield with massive glowing comets and trails (`RealisticStarfield`).
*   **Smooth Motion Design**: 
    *   1.2s application start-up fade-in sequence.
    *   700ms cross-fading glassmorphism panels when toggling themes.
    *   Dynamic text swapping that prevents layout shifting using Framer Motion `popLayout`.
*   **Glassmorphism UI**: Beautiful, translucent invoice rows that react gracefully to hover states and theme swaps.
*   **Fully Responsive**: Perfectly scaled for mobile, tablet, and desktop monitors.

## 🛠️ Technology Stack

*   **Framework**: Next.js 15+ (App Router)
*   **Styling**: Tailwind CSS v4
*   **Animation**: Framer Motion
*   **Icons**: Lucide React
*   **Language**: TypeScript

## 🚀 Getting Started

1.  **Clone the repository** (if applicable) or download the source code.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Run the development server**:
    ```bash
    npm run dev
    ```
4.  Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 📜 Commands

*   `npm run dev` - Starts the local development server.
*   `npm run build` - Creates an optimized production build.
*   `npm run start` - Starts the production server (after building).
*   `npm run lint` - Runs the strict Next.js linter.

## 👨‍💻 Developer Notes
This application utilizes Lazy State Initialization and strict data-model definitions to perfectly adhere to Next.js 15+ React Purity and State-in-Effect rules, preventing hydration mismatches and guaranteeing high-performance rendering.
