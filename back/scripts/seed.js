import pg from "pg";

const mail = process.argv[2];   // facultatif : mail d'un client existant

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  // 1. Les salles (nom est UNIQUE : on peut relancer sans doublon)
  const salles = [
    ["Le Salon", 20, true, "La grande salle de plain-pied, ouverte sur la vitrine. Canapés, tables basses et arbres à chats au plafond : c'est ici que la plupart des pensionnaires font la sieste au soleil. Idéale pour les groupes et les anniversaires."],
    ["L'Étage", 14, false, "Au premier étage, accessible uniquement par un escalier en colimaçon. Ambiance bibliothèque, lumière tamisée, coussins au sol et passerelles murales pour les chats grimpeurs. Parfaite pour lire ou travailler au calme."],
    ["Le Cocon", 10, true, "Petite pièce feutrée en rez-de-chaussée, pensée pour les chats timides et les visites en petit comité. Éclairage doux, bruit limité, accès de plain-pied. Recommandée pour une première rencontre avant une adoption."],
  ];
  for (const [nom, places, pmr, description] of salles) {
    await client.query(
      `INSERT INTO rooms (nom, nbr_places, acces_pmr, description)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (nom) DO NOTHING`,
      [nom, places, pmr, description]
    );
  }

  // 2. Les chats (pas de contrainte d'unicité : on n'ajoute que si la table est vide)
  const { rows: [{ count }] } = await client.query("SELECT COUNT(*) FROM cats");
  if (Number(count) === 0) {
    const chats = [
      ["Moustache", "2021-03-10", "Européen", "M"],
      ["Luna", "2022-06-01", "Siamois", "F"],
      ["Pixel", "2020-11-20", "Maine Coon", "M"],
      ["Noisette", "2023-01-15", "Inconnu", "F"],
    ];
    for (const [nom, naissance, race, sexe] of chats) {
      await client.query(
        `INSERT INTO cats (nom, date_naissance, race, sexe) VALUES ($1, $2, $3, $4)`,
        [nom, naissance, race, sexe]
      );
    }
  }

  // 3. Données liées à un client, si un mail est donné
  if (mail) {
    const { rows } = await client.query(
      "SELECT id, nom, prenom FROM customers WHERE mail = $1",
      [mail]
    );
    if (rows.length === 0) {
      console.error(`Aucun client avec le mail ${mail}`);
      process.exitCode = 1;
    } else {
      const c = rows[0];

      await client.query(
        `INSERT INTO cats_customers (cat_id, customer_id)
         SELECT id, $1 FROM cats ORDER BY id LIMIT 1
         ON CONFLICT DO NOTHING`,
        [c.id]
      );

      await client.query(
        `INSERT INTO reservations
           (date_reservation, places_reservation, customer_id, room_id,
            nom_contact, prenom_contact, tel_contact)
         SELECT NOW() + INTERVAL '7 days', 2, $1, id, $2, $3, '0612345678'
         FROM rooms WHERE nom = 'Le Salon'`,
        [c.id, c.nom, c.prenom]
      );
    }
  }

  console.log("Données ajoutées");
} catch (err) {
  console.error(err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}