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
    return (
        <article className="adopt-chat">
            <h3 className="adopt-chat-nom">{chat.nom}</h3>

            <ul className="adopt-chat-infos">
                <li>Race : {chat.race}</li>
                <li>{chat.sexe === "F" ? "Femelle" : "Mâle"}</li>
                <li>{calculerAge(chat.date_naissance)}</li>
            </ul>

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