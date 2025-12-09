const Models = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET;

exports.register = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    const hpword = await bcrypt.hash(password, 10);

    const user = await Models.User.create({
      userName,
      email,
      password: hpword,
    });
    res.json(user);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Models.User.findOne({ email });

    if (!user) return res.status(400).json({ error: "User not found" });

    const match = await bcrypt.compare(password, user.password);
    
    if (!match) return res.status(400).json({ error: "Incorrect password" });
    const token = jwt.sign({ userId: user._id }, SECRET, { expiresIn: "1h" });
    res.json({ token, userId: user._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
