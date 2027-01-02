import express from 'express';
import mongoose from 'mongoose';
import 'dotenv/config';
import projectRoutes from './routes/projectRoutes.js';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import favouriteRoutes from './routes/favouriteRoutes.js';

const app = express();
const PORT = 8080;

app.use(cors({
  origin: 'http://localhost:5173'  }));

app.use(express.json());
app.use('/api/users', userRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/favourites', favouriteRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'Animated Character Studio API'
  });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch((error) => console.error('MongoDB connection error:', error.message));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});