const mongoose = require("mongoose");

const BookingSchema = new mongoose.Schema({
  providerId: { type: String, required: true },
  service: { type: String, required: true },
  status: { type: String, enum: ["requested", "en-route", "in-progress", "completed"], default: "requested" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = {
  Booking: mongoose.model("Booking", BookingSchema)
};
