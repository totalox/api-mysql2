import mysql from "mysql2/promise";
import "dotenv/config";

const dbHost = process.env.DB_HOST;
const isLoopbackHost = ["localhost", "127.0.0.1", "::1"].includes(
  (dbHost ?? "").toLowerCase(),
);

export const pool = mysql.createPool({
  host: dbHost,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  allowPublicKeyRetrieval: isLoopbackHost,

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});
