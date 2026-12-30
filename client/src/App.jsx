import { useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import { getProjects } from './api/projectsApi';
import ProjectCard from './components/ProjectCard';
import { Routes, Route } from 'react-router';
import ProjectDetails from './pages/ProjectDetails';
import ProjectForm from './components/ProjectForm';
import { deleteProject } from './api/projectsApi';
import { useState } from 'react';
import { updateProject } from './api/projectsApi';
import EditProjectDialog from './components/EditProjectDialog';
import { Container, Typography, Box } from '@mui/material';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';

function ProjectsHome() {
  const {
    data: projects = [],
    isPending,
    isError
  } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects
  });

  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
  mutationFn: deleteProject,
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ['projects']
    });
  }
});

 const [selectedProject, setSelectedProject] = useState(null);
 const editMutation = useMutation({
  mutationFn: ({ id, data }) => updateProject(id, data),
  onSuccess: () => {
    queryClient.invalidateQueries({ queryKey: ['projects'] });
    setSelectedProject(null); }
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
      {deleteMutation.isError && (
      <Typography color="error" sx={{ mb: 2 }}>
      {deleteMutation.error.message}
      </Typography> )}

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
       onDelete={(id) => deleteMutation.mutate(id)}
       deleting={
       deleteMutation.isPending &&
       deleteMutation.variables === project._id } 
       onEdit={() => { editMutation.reset(); 
        setSelectedProject(project); }}/>
      ))}
      </Box>
      )}
      <EditProjectDialog
      project={selectedProject}
      open={Boolean(selectedProject)}
      onClose={() => setSelectedProject(null)}
      onSave={(id, data) => editMutation.mutate({ id, data })}
      saving={editMutation.isPending}
      error={editMutation.isError ? editMutation.error : null}
      />
    </Container>
  );
}

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <ProjectsHome />
            </ProtectedRoute>
          } />

        <Route
          path="/projects/:id"
          element={
            <ProtectedRoute>
              <ProjectDetails />
            </ProtectedRoute>
          } />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;