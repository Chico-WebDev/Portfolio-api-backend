import User from "../models/User.js";
import jwt from "jsonwebtoken";

// Générer un token JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "30d" });
};

// Inscription
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await User.findOne({ email });

  if (userExists) return res.status(400).json({ message: "Utilisateur déjà existant" });

  const user = await User.create({ name, email, password });
  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    token: generateToken(user._id),
    message: "✅ Utilisateur créé avec succès !"
  });
};

// Login
export const authUser = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      token: generateToken(user._id),
      message: "✅ Connexion réussie !"
    });
  } else {
    res.status(401).json({ message: "Email ou mot de passe invalide" });
  }
};
// Profil utilisateur
export const getUserProfile = async (req, res) => {
try {
    // On récupère l'utilisateur en BDD (pour avoir les infos à jour)
    const user = await User.findById(req.user._id).select("-password"); // ⚠️ on exclut le mot de passe

    if (!user) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.json({
      success: true,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role, // ajoute le rôle
        createdAt: user.createdAt, // quand il a été créé
        updatedAt: user.updatedAt, // dernière mise à jour
      },
    });
  } catch (error) {
    console.error("Erreur profil utilisateur:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};