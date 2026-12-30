import { useState } from 'react';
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

const SceneFormDialog = ({ open, onClose, onSave, saving, error }) => {
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('planned');

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      description,
      status
    });
  };

  const handleClose = () => {
    setDescription('');
    setStatus('planned');
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ color: '#7b1fa2', fontWeight: 'bold' }}>
        Add New Scene
      </DialogTitle>

      <Stack component="form" onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField
              label="Scene Description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              multiline
              rows={3}
              required
              fullWidth
            />

            <TextField
              select
              label="Scene Status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              fullWidth
            >
              <MenuItem value="planned">Planned</MenuItem>
              <MenuItem value="ready">Ready</MenuItem>
            </TextField>

            {error && (
              <Alert severity="error">
                {error.message}
              </Alert>
            )}
          </Stack>
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleClose} disabled={saving}>
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={saving || !description.trim()}
            sx={{ bgcolor: '#7b1fa2' }}
          >
            {saving ? 'Saving...' : 'Add Scene'}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
};

export default SceneFormDialog;