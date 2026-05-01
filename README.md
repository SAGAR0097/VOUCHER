# Voucher Pro - Professional Voucher Management System
A polished, production-ready Voucher Management System built with React, Vite, and Tailwind CSS. This application features role-based access control, dynamic voucher entry forms with real-time calculations, and a comprehensive dashboard for tracking financial entries.

## Features
**Role-Based Authentication**:
  - **Admin**: Full access (Create, Read, Edit, Delete).
  - **Staff**: Restricted access (Create and Read only).
    
**Dynamic Voucher Forms**:
  - Responsive layout inspired by professional accounting software.
  - Supports multiple line items per voucher.
  - Real-time Total Debit (DR) and Total Credit (CR) calculations.
  - Auto-clearing narration fields.

**Voucher Listing & Filtering**:
  - Search by narration.
  - Filter by date range and voucher type (Payment/Received).
  - Visual status indicators and stats summary.

**Interactive UI**:
  - Smooth animations using Framer Motion.
  - Professional toast notifications for user actions.
  - Confirmation dialogs for destructive operations.

## Tech Stack
**Framework**: React
**Tooling**: Vite
**Styling**: Tailwind CSS
**Animations**: Framer Motion
**Icons**: Lucide React



## How to Run Locally (via VS Code)

Follow these steps to set up and run the project on your local machine:
### 1. Prerequisites
Ensure you have **Node.js** (version 18.0 or higher) installed. You can download it from [nodejs.org](https://nodejs.org/).

### 2. Open Project in VS Code
1. Open Visual Studio Code.
2. Select **File > Open Folder...** and choose the project directory.

### 3. Install Dependencies
1. Open the integrated terminal in VS Code by pressing `` Ctrl + ` `` (backtick) or going to **Terminal > New Terminal**.
2. Run the following command to install all necessary packages:
   ```bash
   npm install
   ```

### 4. Start Development Server
1. In the same terminal window, run:
   ```bash
   npm run dev
   ```
2. The terminal will show a local URL, typically `http://localhost:3000`.

### 5. View the App
- Open your browser and navigate to `http://localhost:3000`.
- Use the credentials below to log in.

---

## Credentials
| User Type | Username | Password |
| **Admin** | `admin` | `admin123` |
| **Staff** | `staff` | `staff123` |

---

## Project Structure
- `src/context/`: Authentication and Voucher state management.
- `src/pages/`: Main application screens (Login, Dashboard, VoucherForm).
- `src/components/`: Reusable UI elements and utils.
- `src/types.ts`: TypeScript interfaces for the domain model.

## Available Scripts
- `npm run dev`: Starts the Vite development server.
- `npm run build`: Compiles the project for production.
- `npm run lint`: Runs the TypeScript compiler to check for type errors.
