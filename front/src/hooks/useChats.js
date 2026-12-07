import { useEffect, useState } from "react";
import { getChats } from "../services/chatsApi.js";

export function useChats() {
    const [chats, setChats] = useState([]);
    const [chargement, setChargement] = useState(true);
    const [erreur, setErreur] = useState(null);

    useEffect(() => {
        getChats()
            .then((data) => setChats(data.chats ?? data))
            .catch((err) => setErreur(err.message))
            .finally(() => setChargement(false));
    }, []);

    return { chats, chargement, erreur };
}