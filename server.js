import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";

// Configuration de dotenv
dotenv.config();

// Connexion à la base de données
connectDB();

// Initialisation de l'application Express
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Gestion des fichiers statiques
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/users", authRoutes);
app.use("/api/projects", projectRoutes);
app.get("/", (req, res) => res.send("API Portfolio running"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
