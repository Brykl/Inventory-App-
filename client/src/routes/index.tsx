import { createBrowserRouter } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { Home } from '../pages/home/Home';
import { Login } from '../pages/auth/Login';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            // Add more routes here
        ],
    },
    {
        path: '/login',
        element: <Login />,
    },
]);
