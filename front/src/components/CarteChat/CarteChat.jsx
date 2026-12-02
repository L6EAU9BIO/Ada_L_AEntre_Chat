import "./CarteChat.css";

//* Helpers (pas de logique métier lourde, juste de l'affichage) 

function calculerAge(dateNaissance) {
    if (!dateNaissance) return null;
    const naissance = new Date(dateNaissance);
    const maintenant = new Date();
    let age = maintenant.getFullYear() - naissance.getFullYear();
    // Ajuste, si l'anniversaire n'est pas encore passé cette année
    const mois = maintenant.getMonth() - naissance.getMonth();
    if (mois < 0 || (mois === 0 && maintenant.getDate() < naissance.getDate())) {
        age--;
    }
    return age;
}

function formatDate(date) {
    if (!date) return null;
    return new Date(date).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

function CarteChat({ chat, onDemanderAdoption }) {
    const age = calculerAge(chat.date_naissance);
    const estDisponible = !chat.date_depart;

    return (
        <article className="carte-chat">
            {/* Pas de colonne photo dans la table → placeholder */}
            <div className="chat-photo">
                <span>{chat.nom.charAt(0).toUpperCase()}</span>
            </div>

            <div className="chat-infos">
                <h3>{chat.nom}</h3>

                <p className="chat-race">{chat.race}</p>

                <p className="chat-details">
                    {chat.sexe === "M" ? "Mâle" : "Femelle"}
                    {age !== null && ` · ${age} an${age > 1 ? "s" : ""}`}
                </p>

                <p className="chat-arrivee">
                    Arrivé le {formatDate(chat.date_arrivee)}
                </p>
            </div>

            <button
                className="bouton-adopter"
                disabled={!estDisponible}
                onClick={() => onDemanderAdoption(chat.id)}
            >
                {estDisponible ? "Demander à adopter" : "Déjà adopté"}
            </button>
        </article>
    );
}

export default CarteChat;