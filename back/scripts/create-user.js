import pg from "pg";
import bcrypt from "bcryptjs";

const [mail, password, nom, prenom, role = "client"] = process.argv.slice(2);
const ROLES_STAFF = ["gerant", "employe"];

if (!mail || !password || !nom || !prenom) {
  console.error("Usage : npm run db:create-user -- <mail> <mot de passe> <nom> <prenom> [client|gerant|employe]");
  process.exit(1);
}
if (role !== "client" && !ROLES_STAFF.includes(role)) {
  console.error("Rôle invalide : client, gerant ou employe");
  process.exit(1);
}

const hash = await bcrypt.hash(password, 10);

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  if (ROLES_STAFF.includes(role)) {
    await client.query(
      `INSERT INTO staffs (nom, prenom, num_tel, role, mail, mot_de_passe_hash)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [nom, prenom, "0600000000", role, mail, hash]
    );
  } else {
    await client.query(
      `INSERT INTO customers (nom, prenom, num_tel, mail, mot_de_passe_hash)
       VALUES ($1, $2, $3, $4, $5)`,
      [nom, prenom, "0600000000", mail, hash]
    );
  }
  console.log(`Compte créé (${role}) : ${mail}`);
} catch (err) {
  if (err.code === "23505") console.error("Ce mail est déjà utilisé");
  else console.error(err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}