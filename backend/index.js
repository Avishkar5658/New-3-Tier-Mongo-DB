const express = require('express')
const cors = require('cors')
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const trekRoutes = require('./routes/trekRoutes');
const userRoutes = require('./routes/userRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
require('dotenv').config();

const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/treks', trekRoutes);
app.use('/api/users', userRoutes);
app.use('/api/bookings', bookingRoutes);

//test API'S
app.get('/',(req,res)=>{
    res.send("Welcome to Trekvista Backend")
});

//server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});