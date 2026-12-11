import { useState } from "react";
import "./PanneauReservation.css";

// Les horaires de creneaux
const CRENEAUX = ["12H", "13H15", "14H", "15H15"];

// Validation identique au CHECK SQL de ta table reservations 
const REGEX_TEL = /^0[1-9][0-9]{8}$/;

// GENERATION DU CALENDRIER
//les 7 prochains jours (demain → +7)

function genererJours(nombre = 7) {
    const jours = [];
    const formatJour = new Intl.DateTimeFormat("fr-FR", { weekday: "short" });
    const formatMois = new Intl.DateTimeFormat("fr-FR", { month: "short" });

    for (let i = 1; i <= nombre; i++) {
        const date = new Date();          // aujourd'hui
        date.setDate(date.getDate() + i); // on décale de i jours

        jours.push({
            
            iso: date.toISOString().slice(0, 10),

            // Les 3 lignes affichées dans le bouton :
            jour: formatJour.format(date).toUpperCase().replace(".", ""), // "MAR"
            numero: date.getDate(),                                       // 11
            mois: formatMois.format(date).replace(".", ""),               // "déc"
        });
    }
    return jours;
}


// Tout lui est passé par les props et tout remonte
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

    // uniquement les champs du formulaire de contact.
    // Date et créneau, eux, vivent dans le hook car ils composent
    const [nom, setNom] = useState("");
    const [telephone, setTelephone] = useState("");
    const [erreurTel, setErreurTel] = useState("");

    // Le calendrier sera generer a chaque rendu. 
    const jours = genererJours();

    // on regarde si une date du back correspond
    // à un jour affiché. some() = "existe-t-il au moins une..."
    function estReservee(iso) {
        return datesReservees.some((d) => d.date_rencontre === iso);
    }

    // on valide à chaque frappe pour donner un retour immédiat,
    // mais on n'affiche l'erreur que si le champ n'est pas vide
    function handleChangerTel(valeur) {
        setTelephone(valeur);
        setErreurTel(
            valeur && !REGEX_TEL.test(valeur)
                ? "Numéro invalide (10 chiffres, commence par 0)"
                : ""
        );
    }

    // Toutes les conditions doivent être vraies pour activer le
    // bouton : si l'une est fausse, tout est faux.
    const formulaireValide =
        dateChoisie &&           
        creneauChoisi &&        
        nom.trim() &&            
        REGEX_TEL.test(telephone); 

   
    //  Conserver les données de contact et on remonte
    // au hook. Le hook fusionnera avec date/creneau puis appelera
    function handleValider() {
        onValider({
            nom_contact: nom.trim(),
            tel_contact: telephone,
        });
    }

    return (
        <aside className="panneau-reservation">
            <button className="bouton-retour" onClick={onRetour}>
                ← Choisir un autre chat
            </button>

            <div className="panneau-chat">
                <h2>{chat.nom}</h2>
                <p>
                    {chat.race} · {chat.sexe === "M" ? "Mâle" : "Femelle"}
                </p>
            </div>

            {/* ============ CALENDRIER ============ */}
            <div className="panneau-section">
                <h3>Choisir une date</h3>
                <div className="calendrier">
                    {jours.map((j) => {
                        // 3 états possibles pour chaque jour :
                        // - reserve  → grisé, cliquer est impossible (disabled)
                        // - actif    → sélectionné par l'utilisateur (orange)
                        // - neutre   → cliquable, fond beige
                        const reserve = estReservee(j.iso);
                        const actif = dateChoisie === j.iso;

                        return (
                            <button
                                key={j.iso}
                                type="button"
                                // disabled = le navigateur bloque le clic tout seul,
                                disabled={reserve}
                                // Les classes s'ADDITIONNENT selon l'état.
                                // Ex : un jour réservé ET sélectionné aurait
                                // "jour actif reserve" (le disabled empêche ça en pratique)
                                className={`jour ${actif ? "actif" : ""} ${reserve ? "reserve" : ""}`}
                               
                                onClick={() => onChoisirDate(j.iso)}
                            >
                                <span className="jour-nom">{j.jour}</span>
                                <span className="jour-numero">{j.numero}</span>
                                <span className="jour-mois">{j.mois}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ============ CRÉNEAUX ============ */}
            <div className="panneau-section">
                <h3>Choisir un horaire</h3>
                <div className="liste-creneaux">
                    {CRENEAUX.map((c) => (
                        <button
                            key={c}
                            type="button"
                            className={`creneau ${creneauChoisi === c ? "actif" : ""}`}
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

            {/* ============ RÉSUMÉ + VALIDATION ============ */}
            <div className="panneau-validation">
                
                <p className="resume">
                    Rencontre avec <strong>{chat.nom}</strong>
                    {dateChoisie && <> — {new Date(dateChoisie).toLocaleDateString("fr-FR", {
                        weekday: "long", day: "numeric", month: "long",
                    })}</>}
                    {creneauChoisi && <>, {creneauChoisi}</>}
                </p>

                {/* disabled = bouton inactif tant que formulaireValide
                    est falsy. Rien à coder de plus : le navigateur gère. */}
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
    );
}

export default PanneauReservation;