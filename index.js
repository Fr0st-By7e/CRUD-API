const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const app = express();
const port = 3000;

// Connect to MongoDB
const url = process.env.atlas_url;
mongoose.connect(url);
const conn = mongoose.connection;
conn.once('open', () => {
    console.log('MongoDB database connection established successfully');
});
conn.on('error', console.error.bind(console, 'MongoDB connection error:'));

//Middlewares
app.use(express.urlencoded({ extended: true }))
app.use(express.json())

// Import routes
const studentRoutes = require('./routes/student.route');
app.use('/students', studentRoutes);

app.get('/', (req, res) => res.send('CRUD API with MongoDB and Express!'));

app.listen(port, () => console.log(`Example app listening on port ${port}!`))