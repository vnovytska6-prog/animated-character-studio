import express from 'express';
import Project from '../models/projectModel.js';

const router = express.Router();

// GET all animation projects
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find();

    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({
      message: 'Failed to load projects'
    });
  }
});

// GET single project by id
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(Number(req.params.id));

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
    const project = new Project(req.body);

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

export default router;