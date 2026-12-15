import pg from "pg";
import "dotenv/config";

const { Pool } = pg;

let config;

if(process.env.DATABASE_URL) {
	config = { connectionString: process.env.DATABASE_URL};
} else {
	config = {
		host: process.env.DB_HOST,
		port: process.env.DB_PORT,
		user: process.env.DB_USER,
		password: process.env.DB_PASSWORD,
		database: process.env.DB_NAME,
	}
}

export const pool = new Pool(config);