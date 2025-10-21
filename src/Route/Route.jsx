import React from 'react';
import { createBrowserRouter } from 'react-router'
import MainLayout from '../Layout/MainLayout';
import Homepage from '../pages/HomePages';
import AboutUs from '../pages/AboutUs';
import Profile from '../pages/Profile';
import Signin from '../pages/Signin';
import Signup from '../pages/Signup';


const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Homepage />,
            },
            {
                path: "/about-us",
                element: <AboutUs />,
            },
            {
                path: "/profile",
                element: <Profile />,
            },
            {
                path: "/signin",
                element: <Signin />,
            },
            {
                path: "/signup",
                element: <Signup />,
            },
        ]
    }
])


export { router };