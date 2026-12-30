import express from 'express';
import Project from '../models/projectModel.js';
import Counter from '../models/counterModel.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

// All project routes require login
router.use(authMiddleware);

// GET all projects belonging to logged-in user
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find({
      userId: req.user.userId
    });

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to load projects'
    });
  }
});

// GET one project belonging to logged-in user
router.get('/:id', async (req, res) => {
  try {
    const projectId = Number(req.params.id);

    if (!Number.isInteger(projectId)) {
      return res.status(400).json({
        message: 'Invalid project ID'
      });
    }

    const project = await Project.findOne({
      _id: projectId,
      userId: req.user.userId
    });

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to load project'
    });
  }
});

// POST create new animation project
router.post('/', async (req, res) => {
  try {
    // Find the highest existing numeric ID
    const lastProject = await Project.findOne()
      .sort({ _id: -1 })
      .select('_id')
      .lean();

    // Keep the counter above existing IDs
    await Counter.updateOne(
      { _id: 'projects' },
      { $max: { seq: lastProject?._id ?? 0 } },
      { upsert: true }
    );

    // Generate the next numeric ID
    const counter = await Counter.findByIdAndUpdate(
      'projects',
      { $inc: { seq: 1 } },
      { new: true }
    );

    const project = new Project({
      _id: counter.seq,
      userId: req.user.userId,
      title: req.body.title,
      description: req.body.description,
      status: req.body.status,
      scenes: []
    });

    await project.save();

    res.status(201).json(project);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: error.message
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Project with this ID already exists'
      });
    }

    res.status(500).json({
      message: 'Failed to create project'
    });
  }
});

// PUT update only a project belonging to logged-in user
router.put('/:id', async (req, res) => {
  try {
    const projectId = Number(req.params.id);

    if (!Number.isInteger(projectId)) {
      return res.status(400).json({
        message: 'Invalid project ID'
      });
    }

    // Only allow editing these fields
    const updates = {};

    if (req.body.title !== undefined) {
      updates.title = req.body.title;
    }

    if (req.body.description !== undefined) {
      updates.description = req.body.description;
    }

    if (req.body.status !== undefined) {
      updates.status = req.body.status;
    }

    const project = await Project.findOneAndUpdate(
      {
        _id: projectId,
        userId: req.user.userId
      },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    res.status(200).json(project);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: error.message
      });
    }

    res.status(500).json({
      message: 'Failed to update project'
    });
  }
});

// DELETE only a project belonging to logged-in user
router.delete('/:id', async (req, res) => {
  try {
    const projectId = Number(req.params.id);

    if (!Number.isInteger(projectId)) {
      return res.status(400).json({
        message: 'Invalid project ID'
      });
    }

    const project = await Project.findOneAndDelete({
      _id: projectId,
      userId: req.user.userId
    });

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    res.status(200).json({
      message: 'Project deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete project'
    });
  }
});

// POST - Add a new scene to a project
router.post('/:id/scenes', async (req, res) => {
  try {
    const projectId = Number(req.params.id);
    const { description, status } = req.body;

    if (!Number.isInteger(projectId)) {
      return res.status(400).json({
        message: 'Invalid project ID'
      });
    }

    if (!description || !description.trim()) {
      return res.status(400).json({
        message: 'Scene description is required'
      });
    }

    const sceneStatus = status || 'planned';

    if (!['planned', 'ready'].includes(sceneStatus)) {
      return res.status(400).json({
        message: 'Invalid scene status'
      });
    }

    // Find only a project belonging to the logged-in user
    const project = await Project.findOne({
      _id: projectId,
      userId: req.user.userId
    });

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });
    }

    // Calculate the next scene ID and scene number
    const scenes = project.scenes || [];

    const nextSceneId =
      Math.max(0, ...scenes.map(scene => scene.sceneId || 0)) + 1;

    const nextSceneNumber =
      Math.max(0, ...scenes.map(scene => scene.sceneNumber || 0)) + 1;

    const newScene = {
      sceneId: nextSceneId,
      sceneNumber: nextSceneNumber,
      description: description.trim(),
      status: sceneStatus,
      characters: []
    };

    project.scenes.push(newScene);
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: error.message
      });
    }

    res.status(500).json({
      message: 'Failed to add scene'
    }); }
});

// PUT update scene in a project
  router.put('/:id/scenes/:sceneId', async (req, res) => {
  try {
    const projectId = Number(req.params.id);
    const sceneId = Number(req.params.sceneId);

    if (!Number.isInteger(projectId) || !Number.isInteger(sceneId)) {
      return res.status(400).json({
        message: 'Invalid project or scene ID'
      }); }

    // Only find belonging to logged-in user
    const project = await Project.findOne({
      _id: projectId,
      userId: req.user.userId
    });

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      }); }

    // Find the scene inside the project
    const scene = project.scenes.find(
      (item) => item.sceneId === sceneId
    );

    if (!scene) {
      return res.status(404).json({
        message: 'Scene not found'
      }); }

    // Update description
    if (req.body.description !== undefined) {
      if (
        typeof req.body.description !== 'string' ||
        !req.body.description.trim()
      ) {
        return res.status(400).json({
          message: 'Scene description is required'
        });
      }
      scene.description = req.body.description.trim(); }

    // Update status if provided
    if (req.body.status !== undefined) {
      if (!['planned', 'ready'].includes(req.body.status)) {
        return res.status(400).json({
          message: 'Invalid scene status'
        }); }
      scene.status = req.body.status; }

    await project.save();

    res.status(200).json(project);
    } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: error.message
      }); }

    res.status(500).json({
      message: 'Failed to update scene'
    }); } });

    // Removing scene from project
  router.delete('/:id/scenes/:sceneId', async (req, res) => {
  try {
    const projectId = Number(req.params.id);
    const sceneId = Number(req.params.sceneId);

    if (!Number.isInteger(projectId) || !Number.isInteger(sceneId)) {
      return res.status(400).json({
        message: 'Invalid project or scene ID'
      }); }

    // Only find project belonging to logged-in user
    const project = await Project.findOne({
      _id: projectId,
      userId: req.user.userId });

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      }); }

    const sceneIndex = project.scenes.findIndex(
      (scene) => scene.sceneId === sceneId
    );

    if (sceneIndex === -1) {
      return res.status(404).json({
        message: 'Scene not found'
      }); }

    // Remove scene from array
    project.scenes.splice(sceneIndex, 1);
    await project.save();
    res.status(200).json({
      message: 'Scene deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete scene'
    }); } });

    // POST - Add a character to a scene
  router.post('/:id/scenes/:sceneId/characters', async (req, res) => {
  try {
    const projectId = Number(req.params.id);
    const sceneId = Number(req.params.sceneId);
    const { name, description, imageUrl } = req.body;
    if (!Number.isInteger(projectId) || !Number.isInteger(sceneId)) {
      return res.status(400).json({
        message: 'Invalid project or scene ID'
      }); }

    if (typeof name !== 'string' || !name.trim()) {
      return res.status(400).json({
        message: 'Character name is required'
      }); }

    // Only the owner can change this project
    const project = await Project.findOne({
      _id: projectId,
      userId: req.user.userId
    });

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      }); }

    const scene = project.scenes.find(
      (item) => item.sceneId === sceneId
    );

    if (!scene) {
      return res.status(404).json({
        message: 'Scene not found'
      });
    }

    // Find the next character ID in this scene
    const nextCharacterId =
      Math.max(
        0,
        ...scene.characters.map(
          (character) => character.characterId || 0
        )
      ) + 1;

    scene.characters.push({
      characterId: nextCharacterId,
      name: name.trim(),
      description: description || '',
      imageUrl: imageUrl || ''
    });

    await project.save();

    res.status(201).json(project);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: error.message
      });  }

    res.status(500).json({
      message: 'Failed to add character'
    });  } });

export default router;