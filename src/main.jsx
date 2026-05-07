import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { RouterProvider } from 'react-router';
import { createBrowserRouter } from 'react-router';
import { LoginForm } from './components/login-form';
import { SignupForm } from './components/signup-form';
import UsersPage from './pages/UsersPage';
import QueryParameters from './pages/QueryParameters';
import MainLayout from './layouts/MainLayout';
import NotFound404 from './pages/NotFound404';
import UserDetails from './pages/UserDetails';
import { ThemeProvider } from './context/ThemeContext';
import { Provider } from 'react-redux';
import { store } from './store/redux/store';
import { TooltipProvider } from '@/components/ui/tooltip';
import { LoginPage } from './forms/LoginPage';

const router = createBrowserRouter(
  [
    // Not Found 404 Page => Wildcard Route 404
    {
      path: '*',
      element: <NotFound404 />,
    },

    {
      path: '/',
      element: <MainLayout />,
      children: [
        // Root Route
        {
          index: true,
          element: <App />,
        },
        // Static Route
        {
          path: 'query',
          element: <QueryParameters />,
        },

        {
          path: 'users', // after : => path parameter name
          element: <UsersPage />,
        },
        // Dynamic Route
        // {
        //   path: 'users/:id/:name', // after : => path parameter name
        //   element: <UsersPage />,
        // },
        {
          path: 'users/:id', // after : => path parameter name
          element: <UserDetails />,
        },
      ],
    },

    {
      path: 'login',
      element: <LoginPage />,
    },

    {
      path: 'register',
      element: <SignupForm />,
    },
    {
      path: 'tv',
      lazy: import('./pages/TheMovieDB'),
    },

    {
      path: 'dashboard',
      // lazy: () => import('./pages/Dashboard'),
      lazy: async () => {
        const module = await import('./pages/Dashboard');

        return {
          Component: module.default,
          loader: module.loader,
          ErrorBoundary: module.ErrorBoundary,
        };
      },
    },
  ],
  { basename: '/lecture-3' },
);

createRoot(document.getElementById('root')).render(
  // <StrictMode>

  <Provider store={store}>
    {' '}
    {/* Wrap Application with Provider */}
    <ThemeProvider>
      {' '}
      {/* Wrap Application with Provider */}
      <TooltipProvider>
        <RouterProvider router={router} />
      </TooltipProvider>
    </ThemeProvider>
  </Provider>,

  // </StrictMode>,
);

// Send Data Backend
// 1. Inside URL
// 1.1 Path/Route Parameter
// 1.2 Query/Search Parameter => Form(Method="GET")

// 2. Inside Body
// 2.1 Form(Method="POST")

// Lazy Loading ✅
// Route Guarding ✅
// Interceptors ✅
// Zustand ✅
// Context API ✅
// Redux ✅
// React Hook Form ✅
// React Actions
// React Router Actions
// Deployment
// Code splitting
// ENV Variables

// React Router v7 (Data Mode)
// Module include => Component (UI) - loader (Data Fetching) - actions (mutations) - ErrorBoundary - defer (Steaming) - redirect (Guards)

// Lazy Loading: Don't Download this route module until the user navigates to it
