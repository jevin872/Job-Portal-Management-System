const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load env vars before requiring routes
dotenv.config();

const aiRoutes = require('./routes/aiRoutes');

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Mount routes
app.use('/api/ai', aiRoutes);

// Add a simple health check route
app.get('/health', (req, res) => res.status(200).json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
