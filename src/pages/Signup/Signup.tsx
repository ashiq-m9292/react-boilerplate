import React from 'react'
import { Box, Typography } from '@mui/material';
import { CustomButton, CustomField } from '../../components/AllComponents';
import { useDispatch } from 'react-redux';
import toast from 'react-hot-toast';
import { userRegister } from '../../redux/action/UserAction';
import { useNavigate } from 'react-router-dom';
import { ROUTESNAME } from '../../routes/RoutesName';

const Login = () => {
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const dispatch = useDispatch<any>();
  const navigate = useNavigate();

  const handleRegister = async () => {
    setLoading(true);
    try {
      const res = await dispatch(userRegister(name, email, password));
      if (res.success) {
        setName('');
        setEmail('');
        setPassword('');
        navigate(ROUTESNAME.LOGIN);
      };
    } catch (error: any) {
      toast.error(error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box sx={{ width: '100%', height: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <Box sx={{ width: { xs: '90%', sm: '400px', md: '500px', lg: '600px', xl: '700px', xxl: '800px' }, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 4, p: 2, boxSizing: 'border-box' }}>
        <Typography variant="h4">Signup</Typography>

        <CustomField
          label="Name"
          placeholder="Name"
          value={name}
          onChange={(e: any) => setName(e.target.value)}
          variant="outlined"
          fullWidth
        />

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
          title="Signup"
          disabled={loading}
          variant="contained"
          fullWidth
          onClick={handleRegister}
        />
      </Box>
    </Box>
  );
}

export default Login;
