// import React from 'react';
import { Box, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ROUTESNAME } from '../../routes/RoutesName';
import { CustomButton } from '../../components/AllComponents';
import { useDispatch } from 'react-redux';
import { darkUser } from '../../redux/action/DarkAction';
import themeMode from '../../hooks/ThemeMode';

const Home = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<any>();
  const theme = themeMode();
  const handle = () => {
    dispatch(darkUser());
  };

  return (
    <Box sx={{ bgcolor: theme.palette.background.default }}>
      <CustomButton variant="contained" title="Logout" onClick={() => navigate(ROUTESNAME.LOGOUT)} />
      <CustomButton variant="variant" title="Toggle Theme" onClick={() => navigate(ROUTESNAME.LOGOUT)} />
      <Typography variant="h4" sx={{ color: "text.primary" }}>Theme </Typography>

      <CustomButton
        variant="contained"
        title="mode"
        onClick={() => handle()}
      />
    </Box>
  );
}

export default Home;
