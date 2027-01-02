import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { Container, Typography, Button, Box, CircularProgress } from '@mui/material';
import { getProjects } from '../api/projectsApi';
import { useFavourites } from '../contexts/FavouritesContext';

const Favourites = () => {
  const {
    favourites = [],
    isPending: favouritesLoading,
    isError: favouritesError
  } = useFavourites();

  const {
    data: projects = [],
    isPending: projectsLoading,
    isError: projectsError
  } = useQuery({
    queryKey: ['projects'],
    queryFn: getProjects
  });

  const favouriteProjects = projects.filter((project) =>
    favourites.includes(project._id) );

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
      <Button component={Link} to="/" sx={{ mb: 3 }}>
        ← Back to Projects
      </Button>

      <Typography
        variant="h4"
        sx={{ mb: 3, color: 'primary.main', fontWeight: 'bold' }}
      >
        ★ My Favourites
      </Typography>

      {(projectsLoading || favouritesLoading) && (
        <CircularProgress />
      )}

      {(projectsError || favouritesError) && (
        <Typography color="error">
          Could not load favourite projects.
        </Typography>
      )}

      {!projectsLoading &&
        !favouritesLoading &&
        !projectsError &&
        !favouritesError &&
        favouriteProjects.length === 0 && (
          <Typography color="text.secondary">
            No favourite projects yet. Go back and save a project!
          </Typography>
        )}

      {!projectsLoading &&
        !favouritesLoading &&
        !projectsError &&
        !favouritesError && (
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: {
                xs: '1fr',
                sm: 'repeat(2, 1fr)',
                md: 'repeat(3, 1fr)' },
              gap: 3
            }} >
            {favouriteProjects.map((project) => (
              <Box
                key={project._id}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  bgcolor: 'background.paper',
                  color: 'text.primary',
                  border: '1px solid',
                  borderColor: 'divider'
                }} >
                <Typography
                  variant="h6"
                  sx={{ color: 'primary.main', fontWeight: 'bold' }}  >
                  {project.title}
                </Typography>

                <Typography sx={{ my: 2, color: 'text.secondary' }}>
                  {project.description}
                </Typography>

                <Button
                  component={Link}
                  to={`/projects/${project._id}`}
                  variant="outlined" >
                  View Project
                </Button>
              </Box>  ))}
          </Box>   )}
    </Container>
  ); };
  
export default Favourites;