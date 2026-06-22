const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Base health check route
app.get('/', (req, res) => {
    res.json({ 
        status: "success", 
        message: "NiaFi Tech Backend API is running smoothly." 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 NiaFi Server successfully ignited on port ${PORT}`);
});