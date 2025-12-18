const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

// Fail fast: ensure required API key is present on startup
if (!process.env.NEWS_API_KEY || process.env.NEWS_API_KEY === 'your_news_api_key_here') {
  console.error('FATAL: NEWS_API_KEY is not set. Set NEWS_API_KEY in your .env or environment.');
  process.exit(1);
}

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: 'http://localhost:5173' })); // Allow Vite frontend
app.use(express.json());

// Route to get News
app.get('/api/news', async (req, res) => {
  try {
    // Just in case if user forgot to set the API key
    if (process.env.NEWS_API_KEY == null || process.env.NEWS_API_KEY === 'your_news_api_key_here') {
      throw new Error('NEWS_API_KEY is not set in environment variables');
    }
    // Fetching TechCrunch news as an example
    const response = await axios.get(
      `https://newsapi.org/v2/top-headlines?sources=techcrunch&apiKey=${process.env.NEWS_API_KEY}`
    );
    res.json(response.data.articles);
  } catch (error) {
    console.error('Error fetching news:', error.message);
    res.status(500).json({ error: 'Failed to fetch news' });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});