import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Paper, Typography, TextField, MenuItem, Button, Stack, Alert } from '@mui/material';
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
      queryClient.invalidateQueries({
        queryKey: ['projects']
      });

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
      elevation={0}
      sx={{
        p: { xs: 3, sm: 4 },
        mt: 3,
        mb: 4,
        borderRadius: 3,
        bgcolor: 'background.paper',
        color: 'text.primary',
        border: '1px solid',
        borderColor: 'divider',
        boxShadow: '0 8px 30px rgba(123, 31, 162, 0.08)',
        transition: 'box-shadow 0.3s ease, transform 0.3s ease',
        '&:hover': {
          boxShadow: '0 14px 40px rgba(123, 31, 162, 0.16)',
          transform: 'translateY(-2px)'
        }
      }}
    >
      <Typography
        variant="h5"
        sx={{
          color: 'primary.main',
          mb: 3,
          fontWeight: 'bold'
        }}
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
          fullWidth
        />

        <TextField
          label="Description"
          name="description"
          value={form.description}
          onChange={handleChange}
          multiline
          rows={3}
          fullWidth
        />

        <TextField
          select
          label="Project Status"
          name="status"
          value={form.status}
          onChange={handleChange}
          fullWidth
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
            py: 1.5,
            borderRadius: 2,
            fontWeight: 'bold',
            letterSpacing: 0.5,
            bgcolor: '#7b1fa2',
            color: '#ffffff',
            transition: 'all 0.25s ease',
            '&:hover': {
              bgcolor: '#6a1b9a',
              color: '#ffffff',
              transform: 'translateY(-2px)',
              boxShadow: '0 6px 18px rgba(123, 31, 162, 0.3)'
            }
          }}
        >
          {mutation.isPending ? 'Saving...' : 'Create Project'}
        </Button>
      </Stack>
    </Paper>
  );
};

export default ProjectForm;