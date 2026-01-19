const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Simple route
app.get('/', (req, res) => {
  res.json({
    message: 'EcoRoute Backend is running! 🚀',
    status: 'OK',
    time: new Date().toISOString()
  });
});

// Carbon calculation route
app.get('/api/carbon', (req, res) => {
  const { distance = 5, mode = 'car' } = req.query;
  
  // Simple carbon calculation
  const carbonData = {
    walking: 0,
    cycling: 0,
    bus: 89,
    metro: 45,
    car: 192,
    electric: 53
  };
  
  const carbon = (distance * carbonData[mode] || 100) / 1000;
  
  res.json({
    distance: `${distance} km`,
    mode: mode,
    carbon: `${carbon.toFixed(2)} kg CO₂`,
    message: `You saved ${(1.92 - carbon).toFixed(2)} kg vs car!`
  });
});

app.listen(PORT, () => {
  console.log(`🚀 EcoRoute Backend started on http://localhost:${PORT}`);
  console.log(`🌱 Test API: http://localhost:${PORT}/api/carbon?distance=10&mode=bus`);
});