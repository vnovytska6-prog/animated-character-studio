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
import { Container, Typography, Box, Paper } from '@mui/material';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Header from './components/Header';
import ProtectedRoute from './components/ProtectedRoute';
import Favourites from './pages/Favourites';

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
  const completedProjects = projects.filter(
  (project) => project.status === 'completed' ).length;

  const totalScenes = projects.reduce(
  (total, project) => total + (project.scenes?.length || 0),
  0 );

  const deleteMutation = useMutation({
  mutationFn: deleteProject,
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ['projects']
    });
  } });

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
      mt: 4,
      mb: 3,
      px: { xs: 3, md: 5 },
      py: { xs: 5, md: 7 },
      borderRadius: 4,
      color: 'white',
      border: '1px solid #67437d',
      background:
      'radial-gradient(circle at 15% 20%, #71349a 0%, #372047 40%, #171622 100%)',
      boxShadow: '0 12px 35px rgba(123, 31, 162, 0.18)'
    }} >
    <Typography
    sx={{
      color: '#e0baff',
      fontSize: 13,
      letterSpacing: 3,
      fontWeight: 'bold',
      mb: 2
    }} >
    ✦ YOUR CREATIVE ANIMATION WORKSPACE
  </Typography>

  <Typography
    variant="h3"
    sx={{
      fontSize: { xs: '2rem', md: '3rem' },
      fontWeight: 'bold',
      color: '#ffffff',
      mb: 2
    }} >
    Animated Character Studio
  </Typography>

  <Typography
    sx={{
      color: '#d8c8e3',
      fontSize: { xs: 15, md: 18 },
      mb: 3
    }} >
    Bring your stories to life. Create projects,
    build scenes and design unforgettable characters.
  </Typography>

  <Typography sx={{ color: '#e4baff', fontSize: 15 }}>
    🎬 Projects &nbsp; • &nbsp; 🎞️ Scenes &nbsp; • &nbsp; ✨ Characters
  </Typography>
</Box>

    {/* Studio statistics */}
     <Box
     sx={{
     display: 'grid',
     gridTemplateColumns: {
     xs: '1fr',
     sm: 'repeat(3, 1fr)' },
     gap: 2,
     mt: 3,
     mb: 3 }} >
  {[
    { label: 'Total Projects', value: projects.length, icon: '🎬' },
    { label: 'Completed', value: completedProjects, icon: '✨' },
    { label: 'Total Scenes', value: totalScenes, icon: '🎞️' }
  ].map((stat) => (
    <Paper
      key={stat.label}
      sx={{
        p: 3,
        textAlign: 'center',
        borderRadius: 3,
        bgcolor: '#24202f',
        color: 'white',
        border: '1px solid #49345d',
        transition: 'all 0.25s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 25px rgba(160, 90, 220, 0.2)'
        } }} >
      <Typography sx={{ fontSize: 27, mb: 1 }}>
        {stat.icon}
      </Typography>

      <Typography variant="h4" fontWeight="bold">
        {isPending ? '...' : stat.value}
      </Typography>

      <Typography sx={{ color: '#c5b6d2' }}>
        {stat.label}
      </Typography>
    </Paper>
  ))}
</Box>

    {/* Empty state for new users */}
    {!isPending && !isError && projects.length === 0 && (
    <Box
    sx={{
      textAlign: 'center',
      mt: 3,
      mb: 5,
      p: { xs: 3, md: 6 },
      borderRadius: 4,
      bgcolor: '#24202f',
      border: '1px dashed #9564b8',
      color: 'white'
    }}
  >
    <Typography sx={{ fontSize: 45, mb: 2 }}>
      🎬 ✨
    </Typography>

    <Typography
      variant="h5"
      sx={{ color: '#e3baff', fontWeight: 'bold', mb: 2 }}
    >
      Your First Story Starts Here
    </Typography>

    <Typography sx={{ color: '#c8b9d5', mb: 2 }}>
      Your studio is ready! Create your first animation
      project using the form below
    </Typography>

    <Typography sx={{ color: '#aa88c4', fontSize: 14 }}>
      Step 1: Create a Project
      {' → '}
      Step 2: Add Scenes
      {' → '}
      Step 3: Create Characters
    </Typography>
  </Box> )}

      {/* Create Project Form */}
      <ProjectForm />

      {/* Projects section */}
      <Typography variant="h5" sx={{ mt: 4, mb: 2 }}
      > Animation Projects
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

      {!isPending && !isError && projects.length > 0 && (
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

        <Route
          path="/favourites"
          element={
            <ProtectedRoute>
              <Favourites />
            </ProtectedRoute>
          } />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </>
  );
}

export default App;