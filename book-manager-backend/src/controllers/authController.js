import User from "../models/user.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

const createToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });

export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const user = await User.create({ name, email, password });
    const token = createToken(user._id);
    res.cookie("token", token, { httpOnly: true }).json({ user });
  } catch (err) {
    res.status(400).json({ error: "User already exists or invalid input" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ error: "Invalid credentials" });

  const token = createToken(user._id);
  res.cookie("token", token, { httpOnly: true }).json({ user });
};

export const logout = (_, res) => {
  res.clearCookie("token").json({ message: "Logged out" });
};
