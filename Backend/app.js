const express = require('express');
const mongoose = require('mongoose');
const userRoutes = require('./Route/UserRoute');
const keyRoutes = require('./Route/KeyRoute');

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/users", userRoutes);
app.use("/keys", keyRoutes);

mongoose.connect('mongodb+srv://Duleepa:GAq2kyahEm518SWk@cluster0.swemfcd.mongodb.net/')
.then(() => {
    app.listen(5000);
    console.log('Connected to MongoDB');
    console.log('Server is running on port 5000');
})
.catch((err) => {
    console.error('Error connecting to MongoDB:', err);
});