require('dotenv').config();
const express = require("express");
const cors = require('cors');
const connectDB = require('./config/db');

connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/users', require('./routes/userRoutes'));

app.listen(5000, () => {
    console.log("Srever running on port 5000");
});

