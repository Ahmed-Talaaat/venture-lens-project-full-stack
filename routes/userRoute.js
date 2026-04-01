const express=require("express");
const router=express.Router();
const { signup, login } = require("../controller/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/signup", signup);
router.post("/login", login);

// بيانات المستخدم الحالي → أي مستخدم مسجل فقط
router.get("/me", protect, (req, res) => {
  res.status(200).json({
     user: req.user 
    });
});
module.exports = router;