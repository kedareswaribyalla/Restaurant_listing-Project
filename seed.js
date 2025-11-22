require('dotenv').config();
const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurantdb';

async function seed() {
  await mongoose.connect(MONGODB_URI, { });
  console.log('Connected to MongoDB for seeding');

  await Restaurant.deleteMany({});

  const data = [
    { name: 'Spice Villa', cuisine: 'Indian', rating: 4.4, location: 'MG Road', description: 'Homestyle Indian food' },
    { name: 'Pasta Piazza', cuisine: 'Italian', rating: 4.2, location: 'Park Street', description: 'Wood-fired pizzas & pastas' },
    { name: 'Sushi Central', cuisine: 'Japanese', rating: 4.6, location: 'Downtown', description: 'Fresh sushi and sashimi' },
    { name: 'Green Bowl', cuisine: 'Healthy', rating: 4.1, location: 'Tech Park', description: 'Bowls and smoothies' },
    { name: 'Burger Hub', cuisine: 'Fast Food', rating: 4.0, location: 'City Center', description: 'Gourmet burgers' }
  ];

  await Restaurant.insertMany(data);
  console.log('Seed completed');
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
