import mongoose from 'mongoose';

const characterSchema = new mongoose.Schema({
  characterId: Number,
  name: String,
  description: String,
  imageUrl: String
}, { _id: false });

const sceneSchema = new mongoose.Schema({
  sceneId: Number,
  sceneNumber: Number,
  description: String,
  status: {
  type: String,
  enum: ['planned', 'ready'],
  default: 'planned'
},
  videoUrl: String,
  characters: [characterSchema]
}, { _id: false });

const projectSchema = new mongoose.Schema({
  _id: Number,
  userId: { type: mongoose.Schema.Types.ObjectId,
  ref: 'User' },
  title: {
  type: String,
  required: [true, 'Project title is required'],
  trim: true,
  validate: {
    validator: function (value) {
      return value.trim().length >= 3;
    },
    message: 'Project title must contain at least 3 characters'
  }
},
  description: String,
  status: {
    type: String,
    enum: ['planning', 'in progress', 'completed'],
    default: 'planning'
  },
  videoUrl: String,
  scenes: [sceneSchema]
});

const Project = mongoose.model('Project', projectSchema, 'projects');
export default Project;