import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import {
  Paper,
  Typography,
  TextField,
  MenuItem,
  Button,
  Stack,
  Alert
} from '@mui/material';
import { createProject } from '../api/projectsApi';

const ProjectForm = () => {
  const queryClient = useQueryClient();

  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'planning'
  });

  const mutation = useMutation({
    mutationFn: createProject,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });

      setForm({
        title: '',
        description: '',
        status: 'planning'
      });
    }
  });

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    mutation.mutate(form);
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      sx={{
        p: 4,
        mt: 3,
        mb: 4,
        borderRadius: 3
      }}
    >
      <Typography
        variant="h5"
        sx={{ color: '#7b1fa2', mb: 3, fontWeight: 'bold' }}
      >
        Create New Project
      </Typography>

      <Stack spacing={3}>
        <TextField
          label="Project Title"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
          inputProps={{ minLength: 3 }}
        />

        <TextField
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          multiline
          rows={3}
        />

        <TextField
          select
          label="Project Status"
          name="status"
          value={form.status}
          onChange={handleChange}
        >
          <MenuItem value="planning">Planning</MenuItem>
          <MenuItem value="in progress">In Progress</MenuItem>
          <MenuItem value="completed">Completed</MenuItem>
        </TextField>

        {mutation.isError && (
          <Alert severity="error">
            {mutation.error.message}
          </Alert>
        )}

        {mutation.isSuccess && (
          <Alert severity="success">
            Project created successfully!
          </Alert>
        )}

        <Button
          type="submit"
          variant="contained"
          disabled={mutation.isPending}
          sx={{
            bgcolor: '#7b1fa2',
            '&:hover': { bgcolor: '#6a1b9a' }
          }}
        >
          {mutation.isPending ? 'Saving...' : 'Create Project'}
        </Button>
      </Stack>
    </Paper>
  );
};

export default ProjectForm;