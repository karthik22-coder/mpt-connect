
const express = require('express');
const cors = require('cors');
const authRoutes = require('./auth');

const app = express();
const PORT = 5000;

// Middleware MUST come before routes
app.use(express.json());
app.use(cors({ origin: 'http://localhost:5173' }));

// Authentication routes
app.use('/api/auth', authRoutes);

// Home API
app.get('/', (req, res) => {
    res.send('Welcome to MPT Connect Backend!');
});

// Products API
app.get('/api/products', (req, res) => {
    const products = [
        { id: 1, name: 'Chicken Biriyani', category: 'Restaurants', price: 180 },
        { id: 2, name: 'Veg Meals', category: 'Restaurants', price: 100 },
        { id: 3, name: 'Fresh Pizza', category: 'Restaurants', price: 220 },
        { id: 4, name: 'Paracetamol', category: 'Medical', price: 20 },
        { id: 5, name: 'First Aid Kit', category: 'Medical', price: 150 },
        { id: 6, name: 'Vitamin Tablets', category: 'Medical', price: 120 }
    ];

    res.json(products);
});

// Server
app.listen(PORT, () => {
    console.log(`MPT Connect server running on port ${PORT}`);
});
