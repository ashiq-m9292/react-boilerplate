import React from 'react';
import { Button } from '@mui/material';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { userLogout } from '../../redux/action/UserAction';

const Logout = () => {
  const [loading, setLoading] = React.useState(false);
  const dispatch = useDispatch<any>();

  const handleLogout = () => {
    setLoading(true);
    try {
      const res = dispatch(userLogout());
      if (res.success) {
        // toast.success('Logout successful');

      }
    } catch (error: any) {
      toast.error(error.message || 'Logout failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <Button onClick={handleLogout} disabled={loading}>
        logout
      </Button>
    </div>
  );
}

export default Logout;
