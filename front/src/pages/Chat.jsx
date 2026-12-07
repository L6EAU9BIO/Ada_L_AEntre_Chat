import "./Chat.css";
import { useAdoptChat } from "../hooks/adoptChat.js";
import CarteChat from "../components/CarteChat.jsx";

function Chat() {
    const { chats, chargement, erreur } = useAdoptChat();
    

    if (chargement) return <p>Chargement ...</p>;
    if (erreur) return <p className="erreur">{erreur}</p>;

    return (
        <section className="page-chats">
            <h1>Nos chats</h1>

            {chats.length === 0 ? (
                <p>Aucun chat pour le moment.</p>
            ) : (
                <div className="liste-chats">
                    {chats.map((chat) => (
                        <CarteChat
                            key={chat.id}
                            chat={chat}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default Chat;