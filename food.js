// food.js (Backend module)
const express = require('express');
const router = express.Router();

// Sample food data (mock)
const foodData = [
  { id: 1, name: "The Spice House", cuisine: "Indian", delivery: "20–30 min" },
  { id: 2, name: "Sushi World", cuisine: "Japanese", delivery: "25–35 min" },
  { id: 3, name: "Pasta Corner", cuisine: "Italian", delivery: "15–25 min" },
  { id: 4, name: "Burger Hub", cuisine: "Fast Food", delivery: "10–20 min" }
];

// GET all food items
router.get('/', (req, res) => {
  res.json(foodData);
});

module.exports = router;
