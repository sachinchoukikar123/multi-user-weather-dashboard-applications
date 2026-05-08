const mongoose = require("mongoose");

const citySchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  temp: {
    type: Number,
    default: 0,
  },
  condition: {
    type: String,
    default: "Unknown",
  },
  favorite: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model("City", citySchema);