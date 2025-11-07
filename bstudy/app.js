const express = require('express');
const connectDB = require('./config/database'); // import connectDB
require('dotenv').config();

const app = express();
app.use(express.json());

connectDB();

// Default route
app.get('/', (req, res) => {
    res.send('API is running...');
});

const PORT = process.env.PORT || 5000;
// Start the server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));