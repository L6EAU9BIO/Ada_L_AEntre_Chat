import { request } from "./api.js"

export function getChats(filtres = {}){
    const params = new URLSearchParams()
    if (filtres.race) params.set("race", filtres.race)
    const query = params.toString()
return request(`/chat${query ? `?{query}` : ""}`)
}

// Les dates deja occuper pour un chat
export function getDateReserver(chatId){
    return request(`/chat/${chatId}/rencontres`)
}

// Crée la demande de rencontre (cats_customer)
export function creerRencontre(chatId, donnees){
    return request(`/chat/${chatId}/rencontres`, {
        method: "POST",
        body: JSON.stringify(donnees) 
        // donnees = { date_rencontre, creneau ect..}
    })
}


