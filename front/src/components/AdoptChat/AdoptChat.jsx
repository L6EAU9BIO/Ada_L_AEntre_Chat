import './AdoptChat.css'

// Calcule l'âge en années à partir de la date de naissance
function calculerAge(dateNaissance) {
    if (!dateNaissance) return "Âge inconnu"

    const naissance = new Date(dateNaissance)
    const aujourdhui = new Date()

    let ans = aujourdhui.getFullYear() - naissance.getFullYear()
    const anniversairePasse =
        aujourdhui.getMonth() > naissance.getMonth() ||
        (aujourdhui.getMonth() === naissance.getMonth() &&
         aujourdhui.getDate() >= naissance.getDate())
    if (!anniversairePasse) ans--

    if (ans < 1) return "Moins d'un an"
    return ans === 1 ? "1 an" : `${ans} ans`
}

function AdoptChat({ chat, onAdopter }) {
    const initiale = (chat.nom || "?").charAt(0).toUpperCase()

    return (
        <article className="adopt-chat">
            <div className="adopt-chat-photo" aria-hidden="true">
                {initiale}
            </div>

            <div className="adopt-chat-infos">
                <h3 className="adopt-chat-nom">{chat.nom}</h3>
                <p className="adopt-chat-race">{chat.race}</p>
                <p className="adopt-chat-details">
                    {chat.sexe === "F" ? "Femelle" : "Mâle"}
                    {" · "}
                    {calculerAge(chat.date_naissance)}
                </p>
            </div>

            <button
                type="button"
                className="adopt-chat-bouton"
                onClick={() => onAdopter(chat.id)}
            >
                ADOPTER
            </button>
        </article>
    )
}

export default AdoptChat