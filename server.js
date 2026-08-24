const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static assets from your critique tool directory
app.use(express.static(path.join(__dirname, 'ai-critique-tool')));
app.use(express.json());

// Main App Route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'ai-critique-tool', 'index.html'));
});

// API endpoint for design critique processing
app.post('/api/critique', (req, res) => {
  const { designData } = req.body;
  // Insert your custom design critique or visualization logic here
  res.json({
    status: 'success',
    feedback: 'Design layout analyzed successfully.'
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});