const mongoose = require('mongoose');

const RestaurantSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  cuisine: { type: String, required: true, trim: true },
  rating: { type: Number, default: 4.0, min: 0, max: 5 },
  location: { type: String, default: '', trim: true },
  description: { type: String, default: '', trim: true }
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', RestaurantSchema);
