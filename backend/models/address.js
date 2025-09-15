const mongoose = require("mongoose");

const addressSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user", // references User model
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    contact_number: {
      type: String,
      required: true,
    },
    building_name: {
      type: String,
      trim: true,
    },
    colony: {
      type: String,
      trim: true,
    },
    pin_code: { 
        type: String,
        trim: true 
    },
    city: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    nearBy: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Address", addressSchema);
