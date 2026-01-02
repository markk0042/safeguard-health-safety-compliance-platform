# SafeGuard - Health & Safety Compliance Platform

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/markk0042/safeguard-health-safety-compliance-platform)

SafeGuard is a minimalist, high-performance Health & Safety platform featuring secure document distribution, electronic signatures, and compliance tracking. It serves as a central hub for safety officers and employees to manage safety documentation, track acknowledgments, and report incidents efficiently.

## Overview

SafeGuard streamlines the often complex process of health and safety compliance. By leveraging Cloudflare Durable Objects, the platform ensures real-time state management for document workflows and signature storage, providing data consistency and low latency.

The application is built with a focus on "Visual Excellence" and "Interactive Polish," ensuring a seamless user experience across all devices.

## Key Features

- **Dashboard & Overview**: A clean, grid-based dashboard providing a high-level view of compliance status, pending signatures, and recent safety alerts using data visualization.
- **Document Management Center**: A robust repository where administrators can upload safety policies, risk assessments, and training materials with version control.
- **E-Signature & Acknowledgment**: A distraction-free document reader with an embedded signature pad, allowing users to legally sign or acknowledge documents digitally.
- **Incident Reporting Module**: A simplified form wizard for reporting near-misses or accidents, ensuring quick data capture without administrative burden.
- **Audit Trail & Compliance Logs**: A detailed, immutable log of who signed what and when, essential for inspections and legal compliance.
- **User Management**: Role-based access control (Admin vs. Employee) to manage permissions effectively.

## Technology Stack

This project is built on a modern, high-performance stack:

### Core
- **Runtime**: Cloudflare Workers
- **Language**: TypeScript
- **Backend Framework**: Hono
- **Storage**: Cloudflare Durable Objects (for state and metadata)

### Frontend
- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v3
- **UI Components**: Shadcn UI (Radix Primitives)
- **Icons**: Lucide React
- **State Management**: Zustand
- **Forms & Validation**: React Hook Form + Zod
- **Visualization**: Recharts
- **Signatures**: react-signature-canvas

## Getting Started

### Prerequisites

- **Bun**: This project uses `bun` for package management and script execution.
- **Cloudflare Account**: Required for deploying Workers and Durable Objects.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd safeguard-hns-platform
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

### Development

To start the local development server:

```bash
bun run dev
```

This command starts the Vite development server. Open your browser and navigate to the provided local URL (usually `http://localhost:3000`).

### Project Structure

- `src/`: Frontend React application code.
  - `components/`: Reusable UI components (Shadcn UI).
  - `pages/`: Application views (Dashboard, Documents, etc.).
  - `hooks/`: Custom React hooks.
  - `lib/`: Utilities and API clients.
- `worker/`: Cloudflare Worker backend code.
  - `index.ts`: Worker entry point.
  - `user-routes.ts`: API route definitions.
  - `entities.ts`: Durable Object entity definitions.
  - `core-utils.ts`: Core utilities for DO management.
- `shared/`: Types and constants shared between frontend and backend.

## Deployment

This project is configured for seamless deployment to Cloudflare Workers.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/markk0042/safeguard-health-safety-compliance-platform)

### Manual Deployment

To deploy the application to your Cloudflare account:

1. Authenticate with Cloudflare (if not already logged in):
   ```bash
   npx wrangler login
   ```

2. Build and deploy:
   ```bash
   bun run deploy
   ```

This command builds the frontend assets and deploys the Worker with the configured Durable Objects.

## License

This project is proprietary software. All rights reserved.