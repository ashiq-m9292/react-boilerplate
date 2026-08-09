import React from 'react'
import { Box, Typography } from '@mui/material';
import { CustomButton, CustomField } from '../../components/AllComponents';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { userLogin } from '../../redux/action/UserAction';
// import { useNavigate } from 'react-router-dom';
// import { ROUTESNAME } from '../../routes/RoutesName';


const Login = () => {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const dispatch = useDispatch<any>();
  // const navigate = useNavigate();

  const handleLogin = async () => {
    setLoading(true);
    try {
      const res = await dispatch(userLogin(email, password));
      if (res.success) {
        setEmail('');
        setPassword('');
        // navigate('/');
      }
    } catch (error: any) {
      toast.error( error.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  }
  return (
    <Box sx={{ width: '100%', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Box sx={{ width: { xs: '90%', sm: '400px', md: '500px', lg: '600px', xl: '700px', xxl: '800px' }, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 4, p: 2, boxSizing: 'border-box' }}>
        <Typography variant="h4">Login</Typography>

        <CustomField
          label="Email"
          placeholder="Email"
          value={email}
          onChange={(e: any) => setEmail(e.target.value)}
          variant="outlined"
          fullWidth
        />
        <CustomField
          label="Password"
          placeholder="Password"
          value={password}
          onChange={(e: any) => setPassword(e.target.value)}
          variant="outlined"
          fullWidth
        />
        <CustomButton
          title="Login"
          variant="contained"
          disabled={loading}
          fullWidth
          onClick={handleLogin}
        />
      </Box>
    </Box>
  );
}

export default Login;
