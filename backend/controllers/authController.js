const Models = require("../models");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// register new user
exports.register = async (req, res) => {
  try {
    const { userName, email, password } = req.body;

    // check for rqd feilds
    if (!userName || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // check if email in use
    const existingUser = await Models.User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create new user in database
    const user = await Models.User.create({
      userName,
      email,
      password: hashedPassword,
    });

    // generate a JWT token for the new user
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // success res
    return res.status(201).json({
      message: "Register successful",
      token,
      user: {
        id: user._id,
        userName: user.userName,
        email: user.email,
      },
    });
  } catch (error) {
    // log and return error
    console.error("Register error:", error);
    res.status(500).json({ message: "Error registering user" });
  }
};


// login existing user
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // find user by email
    const user = await Models.User.findOne({ email });

    // check user and password co-ordinate
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // generate JWToken
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    // response
    return res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        userName: user.userName,
        email: user.email,
      },
    });
  } catch (error) {
    // log and return error
    console.error("Login error:", error);
    res.status(500).json({ message: "Error logging in" });
  }
};
