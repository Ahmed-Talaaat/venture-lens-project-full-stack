const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true,
    // lowercase: true

  },
  role: {
    type: String,
    enum: ["founder", "investor", "admin"],
    default: "founder"
  }
}, { timestamps: true });


//making hash for password--------> to protect the password

userSchema.pre("save", async function () {
  if (!this.isModified("password")) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

const userModel = mongoose.model("user", userSchema);
module.exports = userModel;