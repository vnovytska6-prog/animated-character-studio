import { Paper, Typography, Chip, Stack } from '@mui/material';
import { Link } from 'react-router';

const statusColors = {
  planning: 'default',
  'in progress': 'warning',
  completed: 'success'
};

const ProjectCard = ({ project }) => {
  return (
    <Paper
      elevation={2}
      sx={{
        p: 3,
        borderRadius: 2,
        textAlign: 'center',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box'
      }}
    >
      <Stack spacing={2} alignItems="center">
        <Typography
         variant="h6"
         component={Link}
         to={`/projects/${project._id}`}
         sx={{
          color: '#7b1fa2',
          fontWeight: 'bold',
          textDecoration: 'none',
          '&:hover': {
          textDecoration: 'underline'
           }  }} >
         {project.title}
        </Typography>

        <Typography variant="body2">
          {project.description}
        </Typography>

        <Chip
          label={project.status}
          color={statusColors[project.status] || 'default'}
          size="small"
          sx={{ width: 'fit-content', minWidth: 100 }}
        />
      </Stack>
    </Paper>
  );
};

export default ProjectCard;