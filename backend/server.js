require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

connectDB();

const authRoutes = require("./routes/authRoutes");
const cardRoutes = require("./routes/savedCardRoutes");
const collectionRoutes = require("./routes/collectionRoutes");
const validationRoutes = require("./routes/validatorRoutes");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
    res.json({message: "MTG Scryfall dev - Backend"})
})

app.use("/api/auth", authRoutes);
app.use("/api/cards", cardRoutes);
app.use("/api/collections", collectionRoutes);
app.use("/api/validate", validationRoutes);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
