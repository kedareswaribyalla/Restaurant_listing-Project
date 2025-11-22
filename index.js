require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Restaurant = require('./models/Restaurant');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurantdb';

async function start() {
  try {
    await mongoose.connect(MONGODB_URI, { });
    console.log('MongoDB connected');

    // GET all with optional search and cuisine filter
    app.get('/api/restaurants', async (req, res) => {
      try {
        const { q, cuisine } = req.query;
        const filter = {};
        if (q) filter.name = { $regex: q, $options: 'i' };
        if (cuisine && cuisine !== 'All') filter.cuisine = cuisine;
        const restaurants = await Restaurant.find(filter).limit(500).sort({ createdAt: -1 });
        res.json(restaurants);
      } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
      }
    });

    // POST new restaurant
    app.post('/api/restaurants', async (req, res) => {
      try {
        const { name, cuisine, rating, location, description } = req.body;
        if (!name || !cuisine) return res.status(400).json({ error: 'name and cuisine are required' });
        const r = new Restaurant({ name, cuisine, rating, location, description });
        await r.save();
        res.status(201).json(r);
      } catch (err) {
        console.error(err);
        res.status(400).json({ error: 'Bad request' });
      }
    });

    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
}

start();
