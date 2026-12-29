import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Button,
  Stack,
  Alert
} from '@mui/material';

const EditProjectDialog = ({ project, open, onClose, onSave, saving, error }) => {
  const [form, setForm] = useState({
    title: '',
    description: '',
    status: 'planning'
  });

  useEffect(() => {
    if (project && open) {
      setForm({
        title: project.title || '',
        description: project.description || '',
        status: project.status || 'planning'
      });
    }
  }, [project, open]);

  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSave(project._id, form);
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ color: '#7b1fa2', fontWeight: 'bold' }} >
       Edit Project 
      </DialogTitle>

      <DialogContent>
        <Stack spacing={3} sx={{ mt: 2 }}>
          <TextField
            label="Project Title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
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

          {error && <Alert severity="error">{error.message}</Alert>}
        </Stack>
      </DialogContent>

      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose} disabled={saving}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={saving || !form.title.trim()}
          sx={{ bgcolor: '#7b1fa2' }}
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditProjectDialog;