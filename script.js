// server.js
const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files (your HTML site)
app.use(express.static(path.join(__dirname, 'public')));

// Database mock file
const DATA_FILE = path.join(__dirname, 'data.json');

// Ensure data.json exists
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify({ spots: [] }, null, 2));
}

// Load spots
function loadData() {
  return JSON.parse(fs.readFileSync(DATA_FILE));
}

// Save spots
function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// -------------------------------
//       API ROUTES
// -------------------------------

// 1️⃣ Taxi estimate (mock logic)
app.get('/api/taxi-estimate', (req, res) => {
  const min = 120, max = 350;
  const estimate = Math.floor(Math.random() * (max - min + 1)) + min;

  res.json({
    estimate: estimate,
    currency: "INR",
    message: `Estimated fare: ₹${estimate} (approx)`
  });
});


// 2️⃣ Transit tips
app.get('/api/transit-tips', (req, res) => {
  res.json({
    tips: [
      "Use metro for fastest city travel during peak hours.",
      "Local buses are cheapest but can be slow.",
      "Try app-based bike rentals for short distances."
    ]
  });
});


// 3️⃣ Get all saved spots
app.get('/api/spots', (req, res) => {
  const data = loadData();
  res.json(data.spots);
});

// 4️⃣ Add a new spot
app.post('/api/spots', (req, res) => {
  const { name, bestTime } = req.body;

  if (!name) {
    return res.status(400).json({ error: "Spot name is required" });
  }

  const data = loadData();
  const newSpot = { id: Date.now(), name, bestTime: bestTime || "Any time" };

  data.spots.push(newSpot);
  saveData(data);

  res.json({ message: "Spot added", spot: newSpot });
});


// 5️⃣ Export plan as text
app.get('/api/export-plan', (req, res) => {
  const samplePlan =
`ExploreMore Plan
--------------------
08:00–09:30 — Visit Red Fort
10:30–12:00 — Explore Old City
13:00–14:00 — Lunch
15:00–17:00 — Qutub Minar
17:30–19:00 — Humayun's Tomb
`;

  res.setHeader('Content-Disposition', 'attachment; filename="plan.txt"');
  res.setHeader('Content-Type', 'text/plain');
  res.send(samplePlan);
});


// -------------------------------
//        START SERVER
// -------------------------------
app.listen(PORT, () => {
  console.log(`🌍 Server running at http://localhost:${PORT}`);
});
