import { Client } from "pg";

export function getConnectionConfig() {
  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e sempre a fecha no final, para não deixar
// conexões penduradas no banco.
export async function query(queryObject) {
  const client = new Client(getConnectionConfig());

  try {
    await client.connect();
    return await client.query(queryObject);
  } finally {
    await client.end();
  }
}

const database = { query, getConnectionConfig };

export default database;
