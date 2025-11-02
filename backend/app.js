const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 1️⃣ Connexion à MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/stb", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ Connecté à MongoDB"))
.catch(err => console.error("❌ Erreur MongoDB:", err));

// 2️⃣ Définition du modèle (Schema)
const reclamationSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  email: { type: String, required: true },
  sujet: { type: String, required: true },
  message: { type: String, required: true },
  clientSTB: { type: String }
}, { timestamps: true });

const Reclamation = mongoose.model("Reclamation", reclamationSchema);

// 3️⃣ Routes Express CRUD

// ➕ Ajouter une réclamation
app.post("/api/reclamations", async (req, res) => {
  try {
    const rec = new Reclamation(req.body);
    await rec.save();
    res.status(201).json(rec);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 📄 Récupérer toutes les réclamations
app.get("/api/reclamations", async (req, res) => {
  const recs = await Reclamation.find();
  res.json(recs);
});

// 🔎 Récupérer une réclamation par ID
app.get("/api/reclamations/:id", async (req, res) => {
  try {
    const rec = await Reclamation.findById(req.params.id);
    if (!rec) return res.status(404).json({ message: "Réclamation non trouvée" });
    res.json(rec);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✏️ Modifier une réclamation
app.put("/api/reclamations/:id", async (req, res) => {
  try {
    const rec = await Reclamation.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!rec) return res.status(404).json({ message: "Réclamation non trouvée" });
    res.json(rec);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ❌ Supprimer une réclamation
app.delete("/api/reclamations/:id", async (req, res) => {
  try {
    const rec = await Reclamation.findByIdAndDelete(req.params.id);
    if (!rec) return res.status(404).json({ message: "Réclamation non trouvée" });
    res.json({ message: "Réclamation supprimée avec succès" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 4️⃣ Lancer le serveur
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur backend lancé sur http://localhost:${PORT}`);
});
  