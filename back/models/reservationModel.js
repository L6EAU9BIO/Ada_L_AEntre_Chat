import { pool } from '../server/db.js'

const COLLONES_AUTORISEES = ["date_reservation", "places_reservation"]

export async function findByRoomAndDate(room_id , date_reservation){
    const { rows } = await pool.query(
        `SELECT *, 
                CASE WHEN customer_id IS NOT NULL THEN 'client'
                ELSE 'staff'
                END AS reserve_par
        FROM reservations
        WHERE room_id = $1
            AND date_reservation::date = $2
            ORDER BY date_reservation`, [room_id, date_reservation]
    ) 
    return rows
    // requete pour recuperer toute les reservation
}

export async function findByRoomAndCreneau(room_id, date_reservation, idExclu = null) {
    const { rows } = await pool.query(
        `SELECT id, places_reservation
        FROM reservations
        WHERE room_id= $1
            AND date_reservation = $2
            AND ($3::int IS NULL OR id <> $3)`,
        [room_id, date_reservation, idExclu]
    )
    return rows
}

export async function findById(id){
    // requete pour recuperer une reservation
    const { rows } = await pool.query(
        `SELECT date_reservation, places_reservation, room_id, customer_id, staff_id
        FROM reservations
        WHERE id = $1` , [id]
        
    )
    return rows [0]
}

export async function creat(data) {
    const { rows } = await pool.query(
        `INSERT INTO reservations 
            (date_reservation, places_reservation, room_id, customer_id, staff_id, nom_contact, prenom_contact, tel_contact) 
        VALUES ($1, $2, $3, $4,$5, $6, $7, $8) 
        RETURNING *`, 
        [data.date_reservation, data.places_reservation, data.room_id, data.customer_id ?? null, data.staff_id ?? null, data.nom_contact, data.prenom_contact, data.tel_contact]
    )
    return rows[0]
}

export async function updateReservation(id, data){
    // requete pour modifier une reservation
    const champs = COLLONES_AUTORISEES.filter(c => data[c] !== undefined)
    const setClose = champs.map((c, i) => `${c} = $${i + 1}`).join(", ")
    const valeurs = champs.map(c => data[c])

    const { rows } = await pool.query(
        `UPDATE reservations SET ${setClose} WHERE id = $${champs.length + 1} RETURNING *`,
        [...valeurs, id]
    )
    return rows[0] || null
} 

export async function remove(id){
    // requete pour supprimer une reservation
    const { rowCount } = await pool.query(
        `DELETE FROM reservations WHERE id = $1`,
        [id]
    )
    return rowCount > 0
}