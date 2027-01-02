import { Paper, Typography, Chip, Stack, Box, Button } from '@mui/material';
import { Link } from 'react-router';
import { useTheme } from '@mui/material/styles';
import { useFavourites } from '../contexts/FavouritesContext';

const statusColors = {
  planning: 'default',
  'in progress': 'warning',
  completed: 'success'
};

const ProjectCard = ({ project, onDelete, deleting, onEdit }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const {
    favourites,
    addToFavourites,
    removeFromFavourites,
    isSaving
  } = useFavourites();

  const isFavourite = favourites.includes(project._id);
  return (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        borderRadius: 3,
        textAlign: 'center',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        bgcolor: 'background.paper',
        color: 'text.primary',
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: isDark
          ? '0 6px 22px rgba(0, 0, 0, 0.2)'
          : '0 6px 22px rgba(0, 0, 0, 0.06)',
        transition: 'transform 0.25s ease, box-shadow 0.25s ease',

        '&:hover': {
          transform: 'translateY(-5px)',
          boxShadow: isDark
            ? '0 12px 30px rgba(183, 123, 232, 0.18)'
            : '0 12px 30px rgba(123, 31, 162, 0.15)'
        }
      }}
    >
      <Stack spacing={2} alignItems="center">
        
        <Button
         size="small"
         variant="text"
         disabled={isSaving}
         aria-label={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
         onClick={() => {
          if (isFavourite) {
          removeFromFavourites(project._id);
          } else { addToFavourites(project._id);
          } }}
         sx={{
         color: isFavourite ? 'warning.main' : 'text.secondary',
         fontWeight: 'bold', '&:hover': {
         bgcolor: 'action.hover'
          } }} >
        {isFavourite ? '★ Saved' : '☆ Add to Favourites'}
        </Button>

        <Typography
          variant="h6"
          component={Link}
          to={`/projects/${project._id}`}
          sx={{
            color: 'primary.main',
            fontWeight: 'bold',
            textDecoration: 'none',
            '&:hover': {
              textDecoration: 'underline'
            }
          }}
        >
          {project.title}
        </Typography>

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {project.description}
        </Typography>

        <Chip
          label={project.status}
          color={statusColors[project.status] || 'default'}
          size="small"
          sx={{ width: 'fit-content', minWidth: 100 }}
        />

        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          🎞️ {project.scenes?.length || 0} Scenes
        </Typography>

        <Button
          variant="outlined"
          size="small"
          fullWidth
          onClick={onEdit}
          sx={{
            color: 'primary.main',
            borderColor: 'primary.main',
            '&:hover': {
              bgcolor: isDark
                ? 'rgba(183, 123, 232, 0.12)'
                : 'rgba(123, 31, 162, 0.06)',
              borderColor: 'primary.main'
            }
          }}
        >
          Edit
        </Button>

        <Button
          variant="outlined"
          color="error"
          size="small"
          fullWidth
          disabled={deleting}
          onClick={() => {
            if (window.confirm(`Delete "${project.title}"?`)) {
              onDelete(project._id);
            }
          }}
        >
          Delete
        </Button>
      </Stack>
    </Paper>
  );
};

export default ProjectCard;