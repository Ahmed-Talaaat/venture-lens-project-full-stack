const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");
const { signupSchema, loginSchema } = require("../validations/userValidation");



// Signup
const signup = async (req, res, next) => {
  try {
    const { error } = signupSchema.validate(req.body);
    if (error)
      return res.status(400).json({
        message: error.details[0].message
      });
    const { name, email, password, role } = req.body;

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        message: "email already exist"
      });
    }

    const user = await userModel.create({ name, email, password, role });

    res.status(201).json({
      message: "user created",
      data: user
    });

  } catch (error) {
    next(error);
  }
};

// Login
const login = async (req, res, next) => {
  try {
    const { error } = loginSchema.validate(req.body);
    if (error)
      return res.status(400).json({
        message: error.details[0].message
      });

    const { email, password } = req.body;

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(404).json({
        message: "user not found"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({
        message: "invalid credential"
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.status(200).json({
      message: "login success",
      token
    });

  } catch (error) {
    next(error);
  }
};

module.exports = { signup, login };
