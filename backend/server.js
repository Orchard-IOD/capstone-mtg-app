// get .env vars
require("dotenv").config();

// get dependencies
const express = require("express");
const cors = require("cors");

// database connection
const connectDB = require("./config/db");

// connect to db
connectDB();

// import routes
const authRoutes = require("./routes/authRoutes");
const cardRoutes = require("./routes/cardRoutes");
const collectionRoutes = require("./routes/collectionRoutes");
const validationRoutes = require("./routes/validatorRoutes");

// create express app
const app = express();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// listen to root endpoint
app.get("/", (req, res) => {
    res.json({message: "MTG Scryfall dev - Backend"})
})

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/cards", cardRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/validate", validationRoutes);

// start server
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
