import { useState } from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Stack, Alert } from '@mui/material';

const CharacterFormDialog = ({
  open,
  onClose,
  onSave,
  saving,
  error
}) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');

  const handleClose = () => {
    setName('');
    setDescription('');
    setImageUrl('');
    onClose();
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSave({
      name: name.trim(),
      description,
      imageUrl
    });
  };

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
      <DialogTitle sx={{ color: '#7b1fa2', fontWeight: 'bold' }}>
        Add New Character
      </DialogTitle>

      <Stack component="form" onSubmit={handleSubmit}>
        <DialogContent>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField
              label="Character Name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
              fullWidth
            />

            <TextField
              label="Description"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              multiline
              rows={3}
              fullWidth
            />

            <TextField
              label="Image URL (optional)"
              value={imageUrl}
              onChange={(event) => setImageUrl(event.target.value)}
              fullWidth
              helperText="You can leave this empty."
            />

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
            disabled={saving || !name.trim()}
            sx={{ bgcolor: '#7b1fa2' }}
          >
            {saving ? 'Saving...' : 'Add Character'}
          </Button>
        </DialogActions>
      </Stack>
    </Dialog>
  );
};

export default CharacterFormDialog;