import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Container, Typography, Paper, Box, Chip, Button, Divider } from '@mui/material';
import { getProjectById, addScene, updateScene, deleteScene, addCharacter } from '../api/projectsApi';
import SceneFormDialog from '../components/SceneFormDialog';
import EditSceneDialog from '../components/EditSceneDialog';
import CharacterFormDialog from '../components/CharacterFormDialog';

const ProjectDetails = () => {
  const { id } = useParams();

  const [sceneDialogOpen, setSceneDialogOpen] = useState(false);
  const [selectedScene, setSelectedScene] = useState(null);
  const [characterSceneId, setCharacterSceneId] = useState(null);
  const queryClient = useQueryClient();

  const {
    data: project,
    isPending,
    isError
  } = useQuery({
    queryKey: ['project', id],
    queryFn: () => getProjectById(id)
  });

  const sceneMutation = useMutation({
    mutationFn: (sceneData) => addScene(id, sceneData),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['project', id]
      });

      setSceneDialogOpen(false);
    }
  });

  const editSceneMutation = useMutation({
  mutationFn: ({ sceneId, data }) =>
    updateScene(id, sceneId, data),

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ['project', id]
    });

    setSelectedScene(null);
  } });

  const deleteSceneMutation = useMutation({
  mutationFn: (sceneId) => deleteScene(id, sceneId),

  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ['project', id]
    }); } });

  const characterMutation = useMutation({
  mutationFn: ({ sceneId, data }) =>
    addCharacter(id, sceneId, data),
  onSuccess: () => {
    queryClient.invalidateQueries({
      queryKey: ['project', id]
    });
    setCharacterSceneId(null);
  } });

  if (isPending) {
    return <Typography>Loading project...</Typography>;
  }

  if (isError) {
    return <Typography color="error">Could not load project.</Typography>;
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
      <Button component={Link} to="/" sx={{ mb: 3 }}>
        ← Back to Projects
      </Button>

      <Paper sx={{ p: 4, borderRadius: 3 }}>
        <Typography
          variant="h4"
          sx={{ color: '#7b1fa2', fontWeight: 'bold', mb: 2 }}
        >
          {project.title}
        </Typography>

        <Typography sx={{ mb: 2 }}>
          {project.description}
        </Typography>

        <Chip
          label={project.status}
          color={project.status === 'completed' ? 'success' : 'default'}
        />

        <Divider sx={{ my: 3 }} />

        <Typography variant="h5" sx={{ mb: 2 }}>
          Scenes
        </Typography>

        {deleteSceneMutation.isError && (
        <Typography color="error" sx={{ mb: 2 }}>
        {deleteSceneMutation.error.message}
        </Typography>
        )}

        <Button
          variant="contained"
          onClick={() => {
            sceneMutation.reset();
            setSceneDialogOpen(true);
          }}
          sx={{
            bgcolor: '#7b1fa2',
            mb: 3,
            '&:hover': { bgcolor: '#6a1b9a' }
          }}
        >
          + Add Scene
        </Button>

        {(!project.scenes || project.scenes.length === 0) && (
          <Typography>No scenes added yet.</Typography>
        )}

        {project.scenes?.map((scene) => (
          <Box
            key={scene.sceneId}
            sx={{
              mb: 3,
              p: 2,
              bgcolor: '#f3e5f5',
              borderRadius: 2
            }}
          >
            <Typography variant="h6">
              Scene {scene.sceneNumber}
            </Typography>

            <Button size="small"
            variant="outlined"
            onClick={() => { editSceneMutation.reset(); setSelectedScene(scene); }}
            sx={{
            mt: 1,
            mb: 2,
            color: '#7b1fa2',
            borderColor: '#7b1fa2' }} >
             Edit Scene
           </Button>

           <Button
           size="small"
           variant="outlined"
           color="error"
           disabled={deleteSceneMutation.isPending}
           onClick={() => {
            if (window.confirm(`Delete Scene ${scene.sceneNumber}?`)) {
            deleteSceneMutation.mutate(scene.sceneId);
           } }}
           sx={{ ml: 1, mb: 2 }} >
            Delete Scene
          </Button>

            <Typography>{scene.description}</Typography>

            <Chip
              label={scene.status}
              size="small"
              sx={{ my: 2 }}
            />

            <Typography variant="subtitle1" fontWeight="bold">
              Characters
            </Typography>

            <Button
            size="small"
            variant="outlined"
            onClick={() => { characterMutation.reset(); setCharacterSceneId(scene.sceneId); }}
            sx={{
            mt: 1,
            mb: 2,
            color: '#7b1fa2',
            borderColor: '#7b1fa2' }} >
            + Add Character
           </Button>

            {scene.characters?.length ? (
              scene.characters.map((character) => (
                <Box key={character.characterId} sx={{ mt: 1 }}>
                  <Typography fontWeight="bold">
                    {character.name}
                  </Typography>

                  <Typography variant="body2">
                    {character.description}
                  </Typography>
                </Box>
              ))
            ) : (
              <Typography variant="body2">
                No characters in this scene.
              </Typography>
            )}
          </Box>
        ))}
      </Paper>

      <SceneFormDialog
        open={sceneDialogOpen}
        onClose={() => setSceneDialogOpen(false)}
        onSave={(sceneData) => sceneMutation.mutate(sceneData)}
        saving={sceneMutation.isPending}
        error={sceneMutation.isError ? sceneMutation.error : null}
      />
      <EditSceneDialog
       scene={selectedScene}
       open={Boolean(selectedScene)}
       onClose={() => setSelectedScene(null)}
       onSave={(sceneId, data) =>
       editSceneMutation.mutate({ sceneId, data }) }
       saving={editSceneMutation.isPending}
       error={ editSceneMutation.isError
        ? editSceneMutation.error
        : null } />
      <CharacterFormDialog
       open={characterSceneId !== null}
       onClose={() => setCharacterSceneId(null)}
       onSave={(data) =>
        characterMutation.mutate({
        sceneId: characterSceneId,
        data }) }
       saving={characterMutation.isPending}
       error={ characterMutation.isError
        ? characterMutation.error
        : null } />
        </Container>
       ); };

export default ProjectDetails;