// import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Login, Signup, Home, Logout } from '../pages/AllPages';
import { ROUTESNAME } from './RoutesName';
import PublicRoute from './PublicRoute';
import ProtectedRoute from './ProtectedRoute';


const AppRoutes = () => {
    return (
        <Routes>
            <Route element={<PublicRoute />}>
                <Route path={ROUTESNAME.LOGIN} element={<Login />} />
                <Route path={ROUTESNAME.SIGNUP} element={<Signup />} />
            </Route>

            <Route element={<ProtectedRoute />}>
                <Route path={ROUTESNAME.HOME} element={<Home />} />
                <Route path={ROUTESNAME.LOGOUT} element={<Logout />} />
            </Route>
        </Routes>
    );
}

export default AppRoutes;
