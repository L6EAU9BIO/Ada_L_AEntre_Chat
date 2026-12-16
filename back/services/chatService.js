import * as chatModel from "../models/chatModel.js"

function httpError(status, message) {
    const err = new Error(message);
    err.status = status;
    return err;
}

// Verifie que l'ID est valide 
function erreur(message, status){
    const error = new Error(message)
    error.status = status
    return error
}
// Verifier que l'ID est un entier , sinon erreur 400
function verifierId(id) {
    const numId = Number(id)
    if (!Number.isInteger(numId) || numId <= 0) {
        throw erreur("ID invalide", 400)
    }
    return numId
}

// Recupere tous les chats 
export async function getAllCat() {
    return chatModel.findAll()
}


// Recupere un chat par son id (null si inc=trouvable)
export async function getChatById(id) {
    return chatModel.findById(verifierId(id))
}

export async function creatChat(data) {
    if (!data || !data.nom) {
        throw erreur("Le nom du chat est obligatoire", 400)
    }
    if (!data.date_arrivee) {
        throw erreur("La date d'arrivé est obligatoire", 400)
    }
    if(!data.date_naissance) {
        throw erreur("Veuiller rentrer une date de naissance", 400)
    }
    if(!data.race) {
        throw erreur("Veuiller saisir la race du chat", 400)
    }
    if(!data.sexe){
        throw erreur("Le sexe de l'animal est obligatoire", 400)
    }
    return chatModel.insert(data)
}

// * update 
export async function updateChat(id, data){
    const numId = verifierId(id)
    if(Object.keys(data ?? {}).length === 0) {
        throw erreur("Aucun champs a modifier", 400)
    }
    return chatModel.update(numId, data)
}

// * delete
export async function deleteChat(id){
    const numId = verifierId(id)
    return chatModel.remove(numId)
}

// Partie rencontre
export async function getRencontres(catId) {
    await getChatById(catId);                  // 404 si le chat n'existe pas
    return chatModel.findRencontresByCatId(catId);
}

export async function createRencontre(catId, customerId, dateRencontre, creneau) {

    // La date est-elle valide (YYYY-MM-DD) ?
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateRencontre) || isNaN(new Date(dateRencontre))) {
        throw httpError(400, "Date invalide (format attendu : YYYY-MM-DD)");
    }
    const aujourdhui = new Date().toISOString().slice(0, 10);
    if (dateRencontre < aujourdhui) {
        throw httpError(400, "La date ne peut pas être dans le passé");
    }

 // 4. Le créneau ? 
    const reservees = await chatModel.findRencontresByCatId(catId);
    const dejaPris = reservees.some(
        (r) =>
            new Date(r.date_rencontre).toISOString().slice(0, 10) === dateRencontre &&
            r.creneau === creneau
    );
    if (dejaPris) throw httpError(409, "Ce créneau est déjà réservé");

    // Création (la contrainte UNIQUE en base protège des réservations simultanées)
    try {
        return await chatModel.createRencontre(catId, customerId, dateRencontre, creneau);
    } catch (err) {
        if (err.code === "23505") throw httpError(409, "Ce créneau est déjà réservé");
        throw err;
    }
}
