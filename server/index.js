import express from 'express';

const app = express();
const PORT = 8080;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Animated Character Studio API'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});