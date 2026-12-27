import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  _id: Number,
  title: {
    type: String,
    required: true
  },
  description: String,
  status: String,
  videoUrl: String
});

const Project = mongoose.model('Project', projectSchema, 'projects');
export default Project;