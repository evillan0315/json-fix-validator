import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/Layout';
import JsonFixerPage from '../pages/JsonFixerPage';
import LoginPage from '../pages/LoginPage';
import JsonToYamlPage from '../pages/utils/json-yaml/JsonToYamlPage'; // Import the new page

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <JsonFixerPage />, // Default landing page
      },
      {
        path: '/login',
        element: <LoginPage />,
      },
      {
        path: '/utils/json-yaml', // New route for the JSON/YAML converter
        element: <JsonToYamlPage />,
      },
      // Add more routes here as needed
    ],
  },
]);
