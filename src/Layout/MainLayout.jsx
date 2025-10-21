import React from 'react';
import Homepage from '../pages/HomePages';
import { Outlet } from 'react-router';
import Navbar from '../components/NavBar';
import { ToastContainer } from 'react-toastify';
const MainLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Outlet></Outlet>
            <ToastContainer></ToastContainer>
        </div>
    );
};

export default MainLayout;