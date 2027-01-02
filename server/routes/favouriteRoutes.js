import express from 'express';
import FavouriteList from '../models/favouriteListModel.js';
import authMiddleware from '../middleware/authMiddleware.js';
import Project from '../models/projectModel.js';

const router = express.Router();

// All favourite routes require login
router.use(authMiddleware);

// GET favourites belonging to loggedin user
router.get('/', async (req, res) => {
  try {
    const list = await FavouriteList.findOne({
      userId: req.user.userId
    });

    res.status(200).json(list ? list.projects : []);
  } catch (error) {
    res.status(500).json({
      message: 'Could not load favourites'
    });
  }
});

// POST - Add project to favourites
router.post('/', async (req, res) => {
  try {
    const projectId = Number(req.body.projectId);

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

    const list = await FavouriteList.findOneAndUpdate(
      { userId: req.user.userId },
      { $addToSet: { projects: projectId } },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(201).json(list.projects);
  } catch (error) {
    res.status(500).json({
      message: 'Could not add favourite'
    });
  }
});

// PUT - Update favourite projects list
router.put('/', async (req, res) => {
  try {
    const projects = req.body.projects;

    if (
      !Array.isArray(projects) ||
      !projects.every(Number.isInteger)
    ) {
      return res.status(400).json({
        message: 'Projects must be an array of numeric IDs'
      });
    }

  const uniqueIds = [...new Set(projects)];
  const ownedProjects = await Project.find({
  _id: { $in: uniqueIds },
   userId: req.user.userId
    });

   if (ownedProjects.length !== uniqueIds.length) {
  return res.status(404).json({
    message: 'One or more projects not found'
  }); }

  const list = await FavouriteList.findOneAndUpdate(
  { userId: req.user.userId },
  { $set: { projects: uniqueIds } },
  { new: true, upsert: true, runValidators: true }
);

res.status(200).json(list.projects);

  } catch (error) {
    res.status(500).json({
      message: 'Could not update favourites'
    });
  }
});

// DELETE - Remove project from favourites
router.delete('/:id', async (req, res) => {
  try {
    const projectId = Number(req.params.id);

    if (!Number.isInteger(projectId)) {
      return res.status(400).json({
        message: 'Invalid project ID'
      });
    }
    const list = await FavouriteList.findOneAndUpdate(
  { userId: req.user.userId },
  { $pull: { projects: projectId } },
  { new: true }
);

    if (!list) {
    return res.status(404).json({
     message: 'Favourite list not found'
    }); }

res.status(200).json(list.projects);
  } catch (error) {
    res.status(500).json({
      message: 'Could not remove favourite'
    });
  }
});

export default router;