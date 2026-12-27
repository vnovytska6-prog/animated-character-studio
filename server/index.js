import express from 'express';
import mongoose from 'mongoose';
import 'dotenv/config';

const app = express();
const PORT = 8080;

app.use(express.json());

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