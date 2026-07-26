const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    profileImage: {
      key: {
        type: String,
        default: null,
      },
    },
  },
  
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);