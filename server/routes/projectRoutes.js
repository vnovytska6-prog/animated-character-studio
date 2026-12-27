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

export default router;