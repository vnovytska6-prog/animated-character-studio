import mongoose from 'mongoose';

const counterSchema = new mongoose.Schema({
  _id: String,
  seq: {
    type: Number,
    required: true
  }
});

const Counter = mongoose.model('Counter', counterSchema);

export default Counter;