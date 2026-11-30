import "./Inscription.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import RegisterForm from "../components/RegisterForm/RegisterForm.jsx";

function Inscription() {
  const { sInscrire } = useAuth();   
  const navigate = useNavigate();    
  const [erreur, setErreur] = useState("");  

  async function handleInscription(nom, prenom, email, motDePasse) {
    setErreur("");
    try {
      await sInscrire(nom, prenom, email, motDePasse);
      navigate("/", { replace: true }); // déjà connecté !
    } catch (err) {
      setErreur(err.message);
    }
  }

  return (
  
  <section className="page-inscription">
    <div className="carte-inscription">
      <RegisterForm onInscription={handleInscription} erreur={erreur} />
      <p className="lien-connexion">
        Déjà un compte ? <Link to="/connexion">Se connecter</Link>
      </p>
    </div>
  </section>
);
}

export default Inscription;
// Comme sInscrire connecte automatiquement, tu navigues directement vers / (comme ta connexion) plutôt que vers /connexion.
// RegisterForm → Inscription → AuthProvider → AuthApi → back. 