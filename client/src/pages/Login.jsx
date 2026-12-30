import { useState } from 'react';
import { useNavigate, Link } from 'react-router';
import { Container, Paper, Typography, TextField, Button, Stack, Alert } from '@mui/material';
import { useAuth } from '../contexts/AuthContext';
import { useQueryClient } from '@tanstack/react-query';

const Login = () => {
  const navigate = useNavigate();
  const { loginUser } = useAuth();
  const queryClient = useQueryClient();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
    await loginUser(username, password);
       queryClient.clear();
       navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Paper sx={{ p: 4, borderRadius: 3 }}>
        <Typography
          variant="h4"
          sx={{ color: '#7b1fa2', fontWeight: 'bold', mb: 3 }}
        >
          Login
        </Typography>

        <Stack component="form" onSubmit={handleSubmit} spacing={3}>
          <TextField
            label="Username"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
            fullWidth
          />

          <TextField
            label="Password"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
            fullWidth
          />

          {error && <Alert severity="error">{error}</Alert>}

          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            sx={{ bgcolor: '#7b1fa2' }}
          >
            {loading ? 'Logging in...' : 'Login'}
          </Button>

          <Typography>
            Don't have an account?{' '}
            <Link to="/signup">Sign up</Link>
          </Typography>
        </Stack>
      </Paper>
    </Container>
  );
};

export default Login;