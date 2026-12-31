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

  // Add a new scene
  const sceneMutation = useMutation({
    mutationFn: (sceneData) => addScene(id, sceneData),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['project', id]
      });

      setSceneDialogOpen(false);
    }
  });

  // Edit an existing scene
  const editSceneMutation = useMutation({
    mutationFn: ({ sceneId, data }) =>
      updateScene(id, sceneId, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['project', id]
      });

      setSelectedScene(null);
    }
  });

  // Delete a scene
  const deleteSceneMutation = useMutation({
    mutationFn: (sceneId) => deleteScene(id, sceneId),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['project', id]
      });
    }
  });

  // Add a character to a scene
  const characterMutation = useMutation({
    mutationFn: ({ sceneId, data }) =>
      addCharacter(id, sceneId, data),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['project', id]
      });

      setCharacterSceneId(null);
    }
  });

  if (isPending) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography>Loading project...</Typography>
      </Container>
    );
  }

  if (isError) {
    return (
      <Container maxWidth="md" sx={{ mt: 4 }}>
        <Typography color="error">
          Could not load project.
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 6 }}>
      <Button component={Link} to="/" sx={{ mb: 3 }}>
        ← Back to Projects
      </Button>

      {/* Project information */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4 },
          borderRadius: 3,
          bgcolor: 'background.paper',
          color: 'text.primary',
          border: '1px solid',
          borderColor: 'divider'
        }}
      >
        <Typography
          variant="h4"
          sx={{
            color: 'primary.main',
            fontWeight: 'bold',
            mb: 2
          }}
        >
          {project.title}
        </Typography>

        <Typography sx={{ mb: 2, color: 'text.secondary' }}>
          {project.description}
        </Typography>

        <Chip
          label={project.status}
          color={project.status === 'completed' ? 'success' : 'default'}
        />

        <Divider sx={{ my: 3 }} />

        {/* Scenes section */}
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
            color: '#ffffff',
            mb: 3,
            '&:hover': {
              bgcolor: '#6a1b9a',
              color: '#ffffff'
            }
          }}
        >
          + Add Scene
        </Button>

        {(!project.scenes || project.scenes.length === 0) && (
          <Typography sx={{ color: 'text.secondary', mb: 2 }}>
            No scenes added yet. Create your first scene!
          </Typography>
        )}

        {project.scenes?.map((scene) => (
          <Box
            key={scene.sceneId}
            sx={{
              mb: 3,
              p: 3,
              bgcolor: 'action.hover',
              color: 'text.primary',
              border: '1px solid',
              borderColor: 'divider',
              borderRadius: 3,
              transition: 'all 0.25s ease',
              '&:hover': {
                borderColor: 'primary.main',
                transform: 'translateY(-2px)'
              }
            }}
          >
            <Typography
              variant="h6"
              sx={{
                fontWeight: 'bold',
                color: 'primary.main',
                mb: 1
              }}
            >
              🎬 Scene {scene.sceneNumber}
            </Typography>

            {/* Scene actions */}
            <Box
              sx={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 1,
                mb: 2
              }}
            >
              <Button
                size="small"
                variant="outlined"
                onClick={() => {
                  editSceneMutation.reset();
                  setSelectedScene(scene);
                }}
                sx={{
                  color: 'primary.main',
                  borderColor: 'primary.main'
                }}
              >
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
                  }
                }}
              >
                Delete Scene
              </Button>
            </Box>

            <Typography sx={{ mb: 2 }}>
              {scene.description}
            </Typography>

            <Chip
              label={scene.status}
              size="small"
              sx={{ mb: 2 }}
            />

            <Divider sx={{ my: 2 }} />

            {/* Characters section */}
            <Typography
              variant="subtitle1"
              sx={{ fontWeight: 'bold', mb: 1 }}
            >
              ✨ Characters
            </Typography>

            <Button
              size="small"
              variant="outlined"
              onClick={() => {
                characterMutation.reset();
                setCharacterSceneId(scene.sceneId);
              }}
              sx={{
                mb: 2,
                color: 'primary.main',
                borderColor: 'primary.main'
              }}
            >
              + Add Character
            </Button>

            {scene.characters?.length ? (
              scene.characters.map((character) => (
                <Box
                  key={character.characterId}
                  sx={{
                    mt: 1,
                    mb: 1,
                    p: 2,
                    borderRadius: 2,
                    bgcolor: 'background.paper',
                    border: '1px solid',
                    borderColor: 'divider'
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 'bold',
                      color: 'primary.main'
                    }}
                  >
                    {character.name}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{ color: 'text.secondary' }}
                  >
                    {character.description}
                  </Typography>
                </Box>
              ))
            ) : (
              <Typography
                variant="body2"
                sx={{ color: 'text.secondary' }}
              >
                No characters in this scene.
              </Typography>
            )}
          </Box>
        ))}
      </Paper>

      {/* Add Scene */}
      <SceneFormDialog
        open={sceneDialogOpen}
        onClose={() => setSceneDialogOpen(false)}
        onSave={(sceneData) => sceneMutation.mutate(sceneData)}
        saving={sceneMutation.isPending}
        error={sceneMutation.isError ? sceneMutation.error : null}
      />

      {/* Edit Scene */}
      <EditSceneDialog
        scene={selectedScene}
        open={Boolean(selectedScene)}
        onClose={() => setSelectedScene(null)}
        onSave={(sceneId, data) =>
          editSceneMutation.mutate({ sceneId, data })
        }
        saving={editSceneMutation.isPending}
        error={editSceneMutation.isError ? editSceneMutation.error : null}
      />

      {/* Add Character */}
      <CharacterFormDialog
        open={characterSceneId !== null}
        onClose={() => setCharacterSceneId(null)}
        onSave={(data) =>
          characterMutation.mutate({
            sceneId: characterSceneId,
            data
          })
        }
        saving={characterMutation.isPending}
        error={characterMutation.isError ? characterMutation.error : null}
      />
    </Container>
  );
};

export default ProjectDetails;