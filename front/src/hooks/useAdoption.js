import { useEffect, useState } from "react";
import { getChats, getDateReserver, creerRencontre } from "../services/adoptionApi.js";

export function useAdoption(){
    const [chat, setChat] = useState([])
    const [chargement, setChargement] = useState(true)
    const [erreur, setErreur] = useState(null)

    // Filtre
    const [filtres, setFiltres] = useState({ race: ""})

    // Chat selectionner + ses dates 
    const [chatSelectionner, setChatSelectionner] = useState(null)
    const [datesReserver, setDatesReserver] = useState([])
    
    // Formulaire de rencontre
    const [dateChoisie, setDateChoisie] = useState(null)
    const [creneauChoisie, setCreneauChoisie] = useState(null)
    
    useEffect(() => {
    getChats(filtres)
        .then((data) => setChat(Array.isArray(data) ? data : data.chat ?? []))
        .catch((err) => setErreur(err.message))
        .finally(() => setChargement(false))
}, [filtres])

   // Quand on clique sur une carte : on charge ses dates indisponibles
    function selectionnerChat(chat) {
        setChatSelectionner(chat);
        setDateChoisie(null);
        setCreneauChoisie(null);
        getDateReserver(chat.id)
            .then((data) => setDatesReserver(data.dates ?? data))
            .catch(() => setDatesReserver([]));
    }

    // Bouton "retour arrière" : on désélectionne
    function retourGrille() {
        setChatSelectionner(null);
        setDatesReserver([]);
    }

    async function validerRencontre(donneesContact) {
        // TODO : créer la rencontre puis confirmer (redirection ? message ?)
        await creerRencontre(chatSelectionner.id, {
            date_rencontre: dateChoisie,
            creneau: creneauChoisie,
            ...donneesContact,
        });
    }

    return {
        chat, chargement, erreur,
        filtres, setFiltres,
        chatSelectionner, selectionnerChat, retourGrille,
        datesReserver, dateChoisie, setDateChoisie,
        creneauChoisie, setCreneauChoisie,
        validerRencontre,
    };
}