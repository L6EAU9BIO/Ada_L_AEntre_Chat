import "./Chat.css";
import { useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth.js";
import { useAdoptChat } from "../hooks/adoptChat.js";
import CarteChat from "../components/CarteChat.jsx";

function Chat() {
    const { utilisateur } = useAuth();
    const { chats, chargement, erreur } = useAdoptChat();
    const navigate = useNavigate();

    function handleDemandeAdoption(chatId) {
        if (!utilisateur) {
            navigate("/connexion");
            return;
        }
        // TODO : ouvrir le formulaire de demande
        // ou appeler demandeAdoption(chatId) du service
        console.log("Demande d'adoption pour le chat", chatId);
    }

    if (chargement) return <p>Chargement ...</p>;
    if (erreur) return <p className="erreur">{erreur}</p>;

    return (
        <section className="page-chats">
            <h1>Nos chats à l'adoption</h1>

            {chats.length === 0 ? (
                <p>Aucun chat disponible pour le moment.</p>
            ) : (
                <div className="liste-chats">
                    {chats.map((chat) => (
                        <CarteChat
                            key={chat.id}
                            chat={chat}
                            onDemanderAdoption={handleDemandeAdoption}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default Chat;