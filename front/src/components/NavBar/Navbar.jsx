import './Navbar.css'
import { useNavigate, useLocation } from 'react-router'

// IMPORT IMAGE
import reservationIcon from '../../assets/reservation.png'
import nosChatsIcon from  '../../assets/nos_chats.png'
import menuIcon from '../../assets/menu.png'
import adoptionIcon from '../../assets/adoption.png'
import planningIcon from '../../assets/planning.png'

function Navbar() {
    const navigate= useNavigate()
    const { pathname } = useLocation()
    const dansReservation = pathname.startsWith("/reservation")
    const dansNosChats = pathname.startsWith("/chat")
    const dansAdoption = pathname.startsWith("/adoption")

  return(  
    <>
    <section className='navbar-section'>

        <button 
            className={dansReservation ? "actif" : "" }
            onClick={() => navigate("/reservation")}
        >
            <img src={ reservationIcon } className='reservation-icon'/>
            RESERVATION
        </button>
      
        <button
            className={dansNosChats ? "actif" : ""}
            onClick={() => navigate("/chat")}>
            
            <img src={ nosChatsIcon } className='nos-chats-icon'/>
            NOS CHATS
        </button>
      
        <button>
            <img src={ menuIcon} className='menu-icon'/>
            MENU
        </button>
      
        <button
        className={dansAdoption ? "actif" : ""}
        onClick={() => navigate("/adoption")}>
            <img src={ adoptionIcon } className='adoption-icon'/>
            ADOPTION
        </button>
      
        <button>
            <img src={ planningIcon } className='planning-icon'/>
            PLANNING
        </button>

    </section>
    </>
  )
}

export default Navbar