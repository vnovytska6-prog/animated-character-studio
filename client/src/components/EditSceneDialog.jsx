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

const EditSceneDialog = ({
  scene,
  open,
  onClose,
  onSave,
  saving,
  error
}) => {
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('planned');

  useEffect(() => {
    if (scene && open) {
      setDescription(scene.description || '');
      setStatus(scene.status || 'planned');
    }
  }, [scene, open]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!scene) return;

    onSave(scene.sceneId, {
      description: description.trim(),
      status
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle
        sx={{
          color: '#7b1fa2',
          fontWeight: 'bold'
        }}
      >
        Edit Scene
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
          <Button onClick={onClose} disabled={saving}>
            Cancel
          </Button>

          <Button
            type="submit"
            variant="contained"
            disabled={saving || !description.trim()}
            sx={{ bgcolor: '#7b1fa2' }}
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
};

export default EditSceneDialog;