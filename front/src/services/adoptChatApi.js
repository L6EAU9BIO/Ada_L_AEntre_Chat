import { request } from "./api.js"

// Recupere la liste des chats disponibles
export function getChat(){
    return request("/chat")
}

// Partie - demande d'adoption 
export function demandeAdoption(chatId){
    return request("/adoption", {
        method: "POST",
        body: JSON.stringify({ chatId })
    })
}