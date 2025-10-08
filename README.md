# 🚀 Portfolio API Backend

![Portfolio API Banner](https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&h=400&fit=crop)

## 🧩 Description

**Portfolio API Backend** est une API REST robuste construite avec **Node.js**, **Express** et **MongoDB**.  
Elle permet de gérer :
- les utilisateurs (authentification sécurisée par JWT),
- les uploads d’images via **Multer**,
- et la gestion d’un tableau de bord **Admin** pour contrôler le contenu du portfolio.

Ce backend est conçu pour être connecté à un **frontend React/Vite** ou tout autre client web/mobile.

---

## ⚙️ Fonctionnalités principales

✅ Authentification avec **JWT** (inscription / connexion / profil utilisateur)  
✅ Sécurisation des mots de passe avec **bcrypt**  
✅ Upload de fichiers (images, documents) via **Multer**  
✅ Rôles utilisateur (`admin` / `user`)  
✅ API REST complète, prête pour une intégration frontend  
✅ Gestion des erreurs et middleware d’authentification  
✅ Compatible avec MongoDB Atlas et .env sécurisé  

---

## 🧰 Technologies utilisées

| Technologie | Description |
|--------------|-------------|
| **Node.js** | Environnement d’exécution JavaScript côté serveur |
| **Express.js** | Framework minimaliste pour créer des routes et middlewares |
| **MongoDB** | Base de données NoSQL pour stocker les utilisateurs et données du portfolio |
| **Mongoose** | ODM pour interagir facilement avec MongoDB |
| **JWT (jsonwebtoken)** | Gestion de l’authentification sécurisée |
| **Multer** | Upload et gestion des fichiers |
| **bcryptjs** | Hashage et comparaison sécurisée des mots de passe |
| **dotenv** | Gestion des variables d’environnement (.env) |

---

## 🗂️ Structure du projet

portfolio-api-backend/
│
├── controllers/ # Logique des routes (register, login, upload, etc.)
├── models/ # Schémas Mongoose (User, Projet, etc.)
├── routes/ # Routes Express
├── middlewares/ # Middleware d’authentification, validation
├── uploads/ # Dossier des fichiers uploadés
├── .env # Variables d’environnement (non commité)
├── server.js # Point d’entrée du serveur
└── package.json


---

## 🔐 Variables d’environnement (.env)

Crée un fichier `.env` à la racine et ajoute :

PORT=5000
MONGO_URI=ton_lien_mongodb_atlas
JWT_SECRET=ta_clé_jwt_secrète

💡 *Tu peux générer une clé JWT avec `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`.*

---

## 🚀 Lancer le projet en local

```bash
# 1️⃣ Installer les dépendances
npm install

# 2️⃣ Lancer le serveur avec nodemon
npm run dev

# 3️⃣ Le serveur démarre sur
http://localhost:5000
🧪 Exemples d’API
🔸 Inscription
POST /api/users/register

json
{
  "name": "User",
  "email": "user2025@gmail.com",
  "password": "User2025",
  "role": "admin"
}
🔸 Connexion
POST /api/users/login

json
{
  "email": "user2025@gmail.com",
  "password": "User2025"
}
🔸 Profil utilisateur
GET /api/users/profile
Headers :

Authorization: Bearer <ton_token_JWT>
🧑‍💻 Auteur
Judikael Ahouansou
Développeur Fullstack | Passionné de Web & IA
📧 chicowebdev@gmail.com

🧾 Licence
Ce projet est distribué sous la licence MIT.
Tu peux le modifier et l’utiliser librement dans tes propres projets.

✨ Backend prêt à être connecté à ton frontend React (Vite, Next.js, etc.) pour créer un portfolio complet, moderne et sécurisé !