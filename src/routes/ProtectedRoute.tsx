import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';
import { LinearProgress } from '@mui/material';
import { ROUTESNAME } from './RoutesName';


const ProtectedRoute = () => {
    const { loading, isAuthenticated } = useSelector((state: any) => state.USER);
    return loading ? <LinearProgress /> : isAuthenticated ? <Outlet /> : <Navigate to={ROUTESNAME.LOGIN} replace />
}

export default ProtectedRoute;
