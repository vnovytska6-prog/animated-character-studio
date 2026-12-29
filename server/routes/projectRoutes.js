import express from 'express';
import Project from '../models/projectModel.js';
import Counter from '../models/counterModel.js';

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
    const lastProject = await Project.findOne()
  .sort({ _id: -1 })
  .select('_id')
  .lean();

await Counter.updateOne(
  { _id: 'projects' },
  { $max: { seq: lastProject?._id ?? 0 } },
  { upsert: true }
);

const counter = await Counter.findByIdAndUpdate(
  'projects',
  { $inc: { seq: 1 } },
  { new: true }
  );

const project = new Project({
  _id: counter.seq,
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

// PUT update an existing animation project
router.put('/:id', async (req, res) => {
  try {
    const projectId = Number(req.params.id);

    if (!Number.isInteger(projectId)) {
      return res.status(400).json({
        message: 'Invalid project ID'
      });
    }
    const updates = { ...req.body };

    // Do not allow the project id be changed
    delete updates._id;
    const project = await Project.findByIdAndUpdate(
      projectId,
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      });}

    res.status(200).json(project);
  } catch (error) {
    if (error.name === 'ValidationError') {
      return res.status(400).json({
        message: error.message
      });}

    res.status(500).json({
      message: 'Failed to update project'
    });}
});

// DELETE remove animation project
router.delete('/:id', async (req, res) => {
  try {
    const projectId = Number(req.params.id);

    if (!Number.isInteger(projectId)) {
      return res.status(400).json({
        message: 'Invalid project ID'
      });}

    const project = await Project.findByIdAndDelete(projectId);

    if (!project) {
      return res.status(404).json({
        message: 'Project not found'
      }); }

    res.status(200).json({
      message: 'Project deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete project'
    }); }
});


export default router;