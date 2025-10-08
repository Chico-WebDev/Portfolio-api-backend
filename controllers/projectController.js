import Project from "../models/Project.js";

// Créer un projet
export const createProject = async (req, res) => {
  const project = await Project.create(req.body);
  res.status(201).json(project);
};

// Récupérer tous les projets
export const getProjects = async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
};

// Récupérer un projet par ID
export const getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (project) {
    res.json(project);
  } else {
    res.status(404).json({ message: "Projet non trouvé" });
  }
};

// Mettre à jour un projet
export const updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  if (project) {
    res.json(project);
  } else {
    res.status(404).json({ message: "Projet non trouvé" });
  }
};

// Supprimer un projet
export const deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);
  if (project) {
    res.json({ message: "Projet supprimé" });
  } else {
    res.status(404).json({ message: "Projet non trouvé" });
  }
};