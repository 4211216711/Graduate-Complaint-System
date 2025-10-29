import User from "../models/UserModel.js";
import bcryptjs from "bcryptjs";
import { errorHandler } from "../utils/error.js";
import jwt from "jsonwebtoken";

export const register = async (req, res, next) => {
  const {
    email,
    indexNumber,
    name,
    level,
    programme,
    intake,
    number,
    password,
  } = req.body;

  if (
    !indexNumber ||
    !email ||
    !password ||
    !name ||
    !level ||
    !programme ||
    !intake ||
    !number ||
    indexNumber === "" ||
    email === "" ||
    password === "" ||
    name === "" ||
    level === "" ||
    programme === "" ||
    intake === "" ||
    number === ""
  ) {
    next(errorHandler(400, "All fields are required"));
  }

  const hashedPassword = bcryptjs.hashSync(password, 10);

  const newUser = new User({
    indexNumber,
    email,
    name,
    level,
    programme,
    intake,
    number,
    password: hashedPassword,
  });

  try {
    await newUser.save();
    res.json("Signup successful");
  } catch (error) {
    next(error);
  }
};
export const login = async (req, res, next) => {
  const { indexNumber, password } = req.body;

  if (!indexNumber || !password || indexNumber === "" || password === "") {
    next(errorHandler(400, "All fields are required"));
  }
  try {
    const validUser = await User.findOne({ indexNumber });
    if (!validUser) {
      return next(errorHandler(404, "User does not exist in the system"));
    }
    const validPassword = bcryptjs.compareSync(password, validUser.password);
    if (!validPassword) {
      return next(errorHandler(400, "Invalid Password"));
    }

    const token = jwt.sign({ id: validUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    const { password: pass, ...rest } = validUser._doc;
    res
      .status(200)
      .cookie("access_token", token, {
        httpOnly: true,
      })
      .json(rest);
  } catch (error) {
    next(error);
  }
};

export const signout = (req, res, next) => {
  try {
    res
      .clearCookie("access_token")
      .status(200)
      .json("User has been signed out");
  } catch (error) {
    next(error);
  }
};

export const updatePassword = async (req, res, next) => {
  const { userId, oldPassword, newPassword } = req.body;

  if (!oldPassword || !newPassword || oldPassword === "" || newPassword === "") {
    return next(errorHandler(400, "All fields are required"));
  }

  try {
    const user = await User.findById(userId);
    if (!user) {
      return next(errorHandler(404, "User not found"));
    }

    const validPassword = bcryptjs.compareSync(oldPassword, user.password);
    if (!validPassword) {
      return next(errorHandler(400, "Invalid old password"));
    }

    const hashedPassword = bcryptjs.hashSync(newPassword, 10);
    user.password = hashedPassword;

    await user.save();
    res.status(200).json("Password updated successfully");
  } catch (error) {
    next(error);
  }
};

export const adminLogin = async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password || email === "" || password === "") {
    return next(errorHandler(400, "All fields are required"));
  }

  try {
    const adminUser = await User.findOne({ email, isAdmin: true });
    if (!adminUser) {
      return next(errorHandler(404, "Admin not found"));
    }

    const validPassword = bcryptjs.compareSync(password, adminUser.password);
    if (!validPassword) {
      return next(errorHandler(400, "Invalid credentials"));
    }

    const token = jwt.sign({ id: adminUser._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    const { password: pass, ...adminData } = adminUser._doc;
    res.cookie("access_token", token, {
      httpOnly: true,
    }).json(adminData);
  } catch (error) {
    next(error);
  }
};


