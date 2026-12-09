require("dotenv").config();
const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userByToken = async (token) => {
  if (!token) {
    throw new Error("Access denied (invalid autorization token).");
  }
  const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
  const user = await User.findOne({ _id: decoded.id });
  if (!user) {
    throw new Error("Id does not exist");
  }
  return user;
};
module.exports = userByToken;
