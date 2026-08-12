import React from 'react';
import { useDispatch, } from "react-redux";
import AppRoutes from "./routes/AppRoutes";
import { loadUser } from './redux/action/UserAction';

const App = () => {
  const dispatch = useDispatch<any>();

  React.useEffect(() => {
    dispatch(loadUser() as any);
  }, [dispatch]);

  return (
    <AppRoutes />
  );
}

export default App;
