const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  userId: String,
  guestName: String,
  guestEmail: String,
  date: String,
  time: String
});

module.exports = mongoose.model("Booking", bookingSchema);