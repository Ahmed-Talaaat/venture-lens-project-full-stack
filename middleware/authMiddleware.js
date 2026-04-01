const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

// حماية الروت بالـ JWT
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select("-password");
    next();
  } catch (error) {
    return res.status(401).json({ 
        message: "Not authorized, token failed"
     });
  }
};

// تقييد الوصول حسب الدور
const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
         message: "You do not have permission"
         });
    }
    next();
  };
};

module.exports = { protect, restrictTo };