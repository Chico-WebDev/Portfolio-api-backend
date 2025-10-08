import mongoose from "mongoose";

// Création du schéma de projet
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [{ type: String, required: true }],
  link: { type: String, required: true },
});

// Création du modèle de projet
const Project = mongoose.model("Project", projectSchema);

export default Project;
