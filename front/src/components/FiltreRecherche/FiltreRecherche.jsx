import { useState } from "react";
import "./FiltreRecherche.css";

function FiltreRecherche({ filtres, onFiltrer }) {
    // l'User tape, on n'envoie au parent qu'au clic
    const [race, setRace] = useState(filtres.race);
    

    function handleSubmit(e) {
        e.preventDefault();
        onFiltrer({ race });
    }

    return (
        <form className="filtres-adoption" onSubmit={handleSubmit}>
            <input
                type="text"
                className="filtre-input"
                placeholder="Race"
                value={race}
                onChange={(e) => setRace(e.target.value)}
            />
        
            <button type="submit" className="filtre-bouton">
                Filtrer
            </button>
        </form>
    );
}

export default FiltreRecherche;