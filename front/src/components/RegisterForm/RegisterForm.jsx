import { useState } from "react";
import "./RegisterForm.css";

function RegisterForm({ onInscription, erreur }) {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [erreurs, setErreurs] = useState({}); 

  function valider() {
    const nouvellesErreurs = {};
    if (!nom.trim()) nouvellesErreurs.nom = "Le nom est requis";
    if (!prenom.trim()) nouvellesErreurs.prenom = "Le prénom est requis";
    if (!email) nouvellesErreurs.email = "L'email est requis";
    else if (!/\S+@\S+\.\S+/.test(email)) nouvellesErreurs.email = "Email invalide";
    if (!motDePasse) nouvellesErreurs.motDePasse = "Le mot de passe est requis";
    else if (motDePasse.length < 8) nouvellesErreurs.motDePasse = "8 caractères minimum";
    if (motDePasse !== confirmation) nouvellesErreurs.confirmation = "Les mots de passe ne correspondent pas";
    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (valider()) onInscription(nom, prenom, email, motDePasse); 
  }

  return (
    <form onSubmit={handleSubmit} className="register-form">
      <h1>Créez votre compte</h1>

      {erreur && <p className="erreur-globale">{erreur}</p>} {}

      <div className="champ">
        <label>Nom</label>
        <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} />
        {erreurs.nom && <p className="erreur">{erreurs.nom}</p>}
      </div>

      <div className="champ">
        <label>Prénom</label>
        <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} /> {}
        {erreurs.prenom && <p className="erreur">{erreurs.prenom}</p>}
      </div>

      <div className="champ">
        <label>Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        {erreurs.email && <p className="erreur">{erreurs.email}</p>} {}
      </div>

      <div className="champ">
        <label>Mot de passe</label>
        <input type="password" value={motDePasse} onChange={(e) => setMotDePasse(e.target.value)} />
        {erreurs.motDePasse && <p className="erreur">{erreurs.motDePasse}</p>}
      </div>

      <div className="champ">
        <label>Confirmer le mot de passe</label>
        <input type="password" value={confirmation} onChange={(e) => setConfirmation(e.target.value)} />
        {erreurs.confirmation && <p className="erreur">{erreurs.confirmation}</p>}
      </div>

      <button type="submit">S'inscrire</button>
    </form>
  );
}

export default RegisterForm;