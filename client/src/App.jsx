import { useQuery } from '@tanstack/react-query';
import { getProjects } from './api/projectsApi';
import ProjectCard from './components/ProjectCard';
import { Routes, Route } from 'react-router';
import ProjectDetails from './pages/ProjectDetails';
import ProjectForm from './components/ProjectForm';

import {
  Container,
  Typography,
  Box
} from '@mui/material';

function ProjectsHome() {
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

      {/* Create Project Form */}
      <ProjectForm />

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
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)'
        },
        gap: 3,
        mt: 2,
        alignItems: 'stretch'
        }}>
      {projects.map((project) => (
      <ProjectCard
      key={project._id}
      project={project}
      />  
      ))}
      </Box>
      )}
    </Container>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<ProjectsHome />} />
      <Route path="/projects/:id" element={<ProjectDetails />} />
    </Routes>
  );
}

export default App;