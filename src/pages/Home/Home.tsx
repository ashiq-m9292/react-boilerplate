import { Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { ROUTESNAME } from '../../routes/RoutesName';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div>

      <Button variant="contained" color="primary">
        Primary
      </Button>
      <Button onClick={() => navigate(ROUTESNAME.LOGOUT)}>
        left to logout
      </Button>
    </div>
  );
}

export default Home;
