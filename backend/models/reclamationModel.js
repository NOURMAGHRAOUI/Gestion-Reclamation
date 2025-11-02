// models/reclamation.model.js
const mongoose = require("mongoose");

const reclamationSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true },
  sujet: { type: String, required: true },
  message: { type: String, required: true },
  clientSTB: { type: String },
}, { timestamps: true });

module.exports = mongoose.model("Reclamation", reclamationSchema);
