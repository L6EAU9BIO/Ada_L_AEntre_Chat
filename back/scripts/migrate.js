import pg from "pg";
import { readFileSync } from "node:fs";

// Chemin relatif à ce script : api/scripts → back/migrations
const sql = readFileSync(
  new URL("../../db/migration_up.sql", import.meta.url),
  "utf8"
);

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

try {
  await client.query(sql);
  console.log("Tables créées");
} catch (err) {
  console.error("Échec de la migration :", err.message);
  process.exitCode = 1;
} finally {
  await client.end();
}