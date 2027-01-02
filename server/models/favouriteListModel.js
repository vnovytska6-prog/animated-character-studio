import mongoose from 'mongoose';

const favouriteListSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },

  projects: [{
    type: Number,
    ref: 'Project'
  }]
});

const FavouriteList = mongoose.model(
  'FavouriteList',
  favouriteListSchema
);

export default FavouriteList;