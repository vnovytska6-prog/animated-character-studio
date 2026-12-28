
import { useQuery } from '@tanstack/react-query';
import { getProjects } from './api/projectsApi';
import {
  Container,
  Typography,
  Box,
  Paper
} from '@mui/material';

function App() {
  const {
    data: projects = [],
    isPending,
    isError
  } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects
  });

  return (
    <Container maxWidth="lg">

      {/* Welcome section */}
      <Box
        sx={{
          textAlign: 'center',
          p: 5,
          mt: 4,
          bgcolor: '#f3e5f5',
          borderRadius: 3
        }}
      >
        <Typography
          variant="h3"
          sx={{
            color: '#7b1fa2',
            fontWeight: 'bold',
            mb: 2
          }}
        >
          Animated Character Studio
        </Typography>

        <Typography variant="h6">
          Manage your animation projects, scenes and characters.
        </Typography>
      </Box>

      {/* Projects section */}
      <Typography
        variant="h5"
        sx={{ mt: 4, mb: 2 }}
      >
        Animation Projects
      </Typography>

      {isPending && (
        <Typography>Loading projects...</Typography>
      )}

      {isError && (
        <Typography color="error">
          Could not load projects.
        </Typography>
      )}

      {!isPending && !isError && (
        <Box sx={{ display: 'grid', gap: 2 }}>
          {projects.map((project) => (
            <Paper
              key={project._id}
              elevation={2}
              sx={{
                p: 3,
                borderRadius: 2
              }}
            >
              <Typography
                variant="h6"
                sx={{ color: '#7b1fa2' }}
              >
                {project.title}
              </Typography>

              <Typography>
                {project.description}
              </Typography>

              <Typography
                variant="body2"
                sx={{ mt: 1, color: 'text.secondary' }}
              >
                Status: {project.status}
              </Typography>
            </Paper>
          ))}
        </Box>
      )}

    </Container>
  );
}

export default App;
