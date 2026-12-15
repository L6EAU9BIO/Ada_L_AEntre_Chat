import { useAdoption } from "../hooks/useAdoption.js"
import FiltreRecherche from "../components/FiltreRecherche/FiltreRecherche.jsx"
import CarteChat from "../components/CarteChat/CarteChat.jsx"
import PanneauReservation from "../components/PanneauReservation/PanneauReservation.jsx"

function Adoption() {
    const adoption = useAdoption()

    if (adoption.chargement) return <p>Chargement ...</p>
    if (adoption.erreur) return <p className="erreur">{adoption.erreur}</p>

    return (
        <section className="page-adoption">
            <FiltreRecherche filtres={adoption.filtres} onFiltrer={adoption.setFiltres} />

            <div className={`contenu-adoption ${adoption.chatSelectionner ? "avec-panneau" : ""}`}>
                <div className="grille-chats">
                    {adoption.chat.map((c) => (
                        <CarteChat
                            key={c.id}
                            chat={c}
                            onSelectionner={() => adoption.selectionnerChat(c)}
                            selectionne={adoption.chatSelectionner?.id === c.id}
                        />
                    ))}
                </div>

                {adoption.chatSelectionner && (
                    <PanneauReservation
                        chat={adoption.chatSelectionner}
                        datesReservees={adoption.datesReserver}
                        dateChoisie={adoption.dateChoisie}
                        onChoisirDate={adoption.setDateChoisie}
                        creneauChoisi={adoption.creneauChoisie}
                        onChoisirCreneau={adoption.setCreneauChoisie}
                        onRetour={adoption.retourGrille}
                        onValider={adoption.validerRencontre}
                    />
                )}
            </div>
        </section>
    )
}

export default Adoption