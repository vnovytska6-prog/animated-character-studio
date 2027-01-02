import { Link, useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { IconButton, Tooltip } from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import { useStudioTheme } from '../contexts/ThemeContext';

const Header = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { username, isAuthenticated, logoutUser } = useAuth();
  const { mode, toggleTheme } = useStudioTheme();

  const handleLogout = () => {
    logoutUser();

    // Remove cached project data when changing users
    queryClient.clear();

    navigate('/login');
  };

  return (
    <AppBar
      position="static"
      sx={{ bgcolor: '#6a1b9a' }}
    >
      <Toolbar>
        <Typography
          component={Link}
          to="/"
          variant="h6"
          sx={{
            flexGrow: 1,
            color: 'white',
            textDecoration: 'none',
            fontWeight: 'bold'
          }} >
        Animated Character Studio
      </Typography>

      {/* Light / Dark Mode button */}
      {isAuthenticated && (
      <Button
        component={Link}
        to="/favourites"
        color="inherit"
        sx={{ mr: 2, whiteSpace: 'nowrap' }} >
        ★ My Favourites
      </Button> )}
      
      <Tooltip title={mode === 'dark' ? 'Light Mode' : 'Dark Mode'}>
        <IconButton
          onClick={toggleTheme}
          sx={{
            color: 'white',
            mr: 2,
            border: '1px solid rgba(255,255,255,0.3)',
            '&:hover': {
              bgcolor: 'rgba(255,255,255,0.15)'
            } }} >
          {mode === 'dark' ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
      </Tooltip>

      {isAuthenticated ? (
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Typography>
              Welcome, {username}!
            </Typography>

            <Button
              color="inherit"
              variant="outlined"
              onClick={handleLogout}
              sx={{ borderColor: 'white' }}
            >
              Logout
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Button color="inherit" component={Link} to="/login">
              Login
            </Button>

            <Button color="inherit" component={Link} to="/signup">
              Sign Up
            </Button>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;