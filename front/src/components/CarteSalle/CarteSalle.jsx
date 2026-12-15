import './CarteSalle.css'
import salon from '../../assets/salles/salon.png'
import cocon from '../../assets/salles/cocon.png'
import etage from '../../assets/salles/etage.png'

const listeSalles = {"Le Salon": salon, "L'Étage": etage, "Le Cocon": cocon}

function CarteSalle({salle, onChoisir}) {
    return(
        <article className='carte-salle'>
            <h3>{salle.nom}</h3>
            <img src={listeSalles[salle.nom]} alt={`Illustration de la salle ${salle.nom}`}/>
            <p className='carte-salle-description'>{salle.description}</p>
            <p><strong>Capacité :</strong> {salle.nbr_places}</p>
            <p><strong>Accès PMR :</strong> {salle.acces_pmr ? "OUI" : "NON"}</p>
            <button onClick={() => onChoisir(salle)}>Choisir cette salle</button>
        </article>
    )
}

export default CarteSalle