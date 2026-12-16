import { useState } from "react"
import "./PanneauReservation.css"

const CRENEAUX = ["12H", "13H15", "14H", "15H15"]
const REGEX_TEL = /^0[1-9][0-9]{8}$/

function genererJours(nombre = 7) {
    const jours = []
    const formatJour = new Intl.DateTimeFormat("fr-FR", { weekday: "short" })
    const formatMois = new Intl.DateTimeFormat("fr-FR", { month: "short" })

    for (let i = 1; i <= nombre; i++) {
        const date = new Date()
        date.setDate(date.getDate() + i)

        jours.push({
            iso: date.toISOString().slice(0, 10),
            jour: formatJour.format(date).toUpperCase().replace(".", ""),
            numero: date.getDate(),
            mois: formatMois.format(date).replace(".", ""),
        })
    }
    return jours
}

function PanneauReservation({
    chat,
    datesReservees,
    dateChoisie,
    creneauChoisi,
    onChoisirDate,
    onChoisirCreneau,
    onRetour,
    onValider,
}) {
    const [nom, setNom] = useState("")
    const [telephone, setTelephone] = useState("")
    const [erreurTel, setErreurTel] = useState("")

    const jours = genererJours()
    const dates = datesReservees ?? [] // ← évite le crash si API en 500

    function estReservee(iso) {
        return dates.some((d) => d.date_rencontre === iso)
    }

    function handleChangerTel(valeur) {
        setTelephone(valeur)
        setErreurTel(
            valeur && !REGEX_TEL.test(valeur)
                ? "Numéro invalide (10 chiffres, commence par 0)"
                : ""
        )
    }

    const formulaireValide =
        dateChoisie &&
        creneauChoisi &&
        nom.trim() &&
        REGEX_TEL.test(telephone)

    function handleValider() {
        onValider({
            nom_contact: nom.trim(),
            tel_contact: telephone,
        })
    }

    return (
        <aside className="panneau-reservation">
            <button type="button" className="bouton-retour" onClick={onRetour}>
                ← Choisir un autre chat
            </button>

            <div className="panneau-chat">
                <h2>{chat.nom}</h2>
                <p>
                    {chat.race} · {chat.sexe === "M" ? "Mâle" : "Femelle"}
                </p>
            </div>

            <div className="panneau-section">
                <h3>Choisir une date</h3>
                <div className="calendrier">
                    {jours.map((j) => {
                        const reserve = estReservee(j.iso)
                        const actif = dateChoisie === j.iso

                        return (
                            <button
                                key={j.iso}
                                type="button"
                                disabled={reserve}
                                className={`jour ${actif ? "actif" : ""} ${
                                    reserve ? "reserve" : ""
                                }`}
                                onClick={() => onChoisirDate(j.iso)}
                            >
                                <span className="jour-nom">{j.jour}</span>
                                <span className="jour-numero">{j.numero}</span>
                                <span className="jour-mois">{j.mois}</span>
                            </button>
                        )
                    })}
                </div>
            </div>

            <div className="panneau-section">
                <h3>Choisir un horaire</h3>
                <div className="liste-creneaux">
                    {CRENEAUX.map((c) => (
                        <button
                            key={c}
                            type="button"
                            className={`creneau ${
                                creneauChoisi === c ? "actif" : ""
                            }`}
                            onClick={() => onChoisirCreneau(c)}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            <div className="panneau-section panneau-contact">
                <input
                    type="text"
                    placeholder="Nom"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                />
                <input
                    type="tel"
                    placeholder="Numéro de téléphone"
                    value={telephone}
                    onChange={(e) => handleChangerTel(e.target.value)}
                />
                {erreurTel && <p className="erreur">{erreurTel}</p>}
            </div>

            <div className="panneau-validation">
                <p className="resume">
                    Rencontre avec <strong>{chat.nom}</strong>
                    {dateChoisie && (
                        <>
                            {" — "}
                            {new Date(dateChoisie).toLocaleDateString("fr-FR", {
                                weekday: "long",
                                day: "numeric",
                                month: "long",
                            })}
                        </>
                    )}
                    {creneauChoisi && <>, {creneauChoisi}</>}
                </p>

                <button
                    type="button"
                    className="bouton-valider"
                    disabled={!formulaireValide}
                    onClick={handleValider}
                >
                    Valider
                </button>
            </div>
        </aside>
    )
}

export default PanneauReservation