import "./AdoptionChat.css"
import { useAdoption } from "../hooks/useChat.js"
import FiltreRecherche from "../components/FiltreRecherche/FiltreRecherche.jsx"
import CarteChat from "../components/CarteChat/CarteChat.jsx"
import PanneauReservation from "../components/PanneauReservation/PanneauReservation.jsx"


function Adoption(){
    const adoption = useAdoption()

    if(adoption.chargement) return <p>Chargement ...</p>
    if (adoption.erreur) return <p className="erreur">{adoption.erreur}</p>

    return (
        <section className="page-adoption">
            <FiltreRecherche filtres={adoption.filtres} onFiltrer={adoption.setFiltrers}/>

            <div className={`contenu-adoption ${adoption.chatSelectionne ? "avec-panneau" : ""}`}>
                <div className="grille-chats">
                    {adoption.chats.map((chat) => (
                        <CarteChat key={chat.id} chat={chat} onSelectionner={() => adoption.sellectionnerChat(chat)}
                        selectionne={adoption.chatSelectionne?.id === chat.id}/>
                    ))}
                </div>
                 {adoption.chatSelectionne && (
                    <PanneauReservation
                        chat={adoption.chatSelectionne}
                        datesReservees={adoption.datesReservees}
                        dateChoisie={adoption.dateChoisie}
                        onChoisirDate={adoption.setDateChoisie}
                        creneauChoisi={adoption.creneauChoisi}
                        onChoisirCreneau={adoption.setCreneauChoisi}
                        onRetour={adoption.retourGrille}
                        onValider={adoption.validerRencontre}
                    />
                 )}
            </div>
        </section>
    )
}
export default Adoption;