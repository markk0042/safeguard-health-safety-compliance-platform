import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import '@/index.css'
import { HomePage } from '@/pages/HomePage'
import { DocumentsPage } from '@/pages/DocumentsPage'
import { SignDocumentPage } from '@/pages/SignDocumentPage'
import { IncidentsPage } from '@/pages/IncidentsPage'
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/documents",
    element: <DocumentsPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/documents/:id/sign",
    element: <SignDocumentPage />,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/incidents",
    element: <IncidentsPage />,
    errorElement: <RouteErrorBoundary />,
  },
  // Fallback for demo links
  {
    path: "/compliance",
    element: <HomePage />, // Placeholder
  },
  {
    path: "/settings",
    element: <HomePage />, // Placeholder
  }
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </StrictMode>,
)