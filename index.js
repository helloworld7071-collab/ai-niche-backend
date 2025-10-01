const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Dummy YouTube channels data
const channels = [
  { name: 'Faceless Tech Channels', views: 12000 },
  { name: 'AI Tools Tutorials', views: 25000 },
  { name: 'Productivity Hacks', views: 18000 },
  { name: 'Finance Tips', views: 15000 },
];

app.get('/api/niches', (req, res) => {
  const keyword = req.query.keyword || '';
  const filtered = channels.filter(c =>
    c.name.toLowerCase().includes(keyword.toLowerCase())
  );
  res.json(filtered);
});

app.listen(port, () => {
  console.log(`Backend running on port ${port}`);
});
