const Joi = require("joi");

// تسجيل مستخدم جديد
exports.signupSchema = Joi.object({
  name: Joi.string().min(3).max(30).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  // role: Joi.string().valid("founder", "investor", "admin").default("founder")
});

// تسجيل دخول
exports.loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required()
});