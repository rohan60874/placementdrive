require('dotenv').config(); // Load env vars
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');


const app = express();
const PORT = 5000;

// Connect MongoDB
connectDB();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is running!');
});

app.use("/api/auth", require("./Routes/auth.js")); // Use auth routes

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
