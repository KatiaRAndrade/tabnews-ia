import { Client } from "pg";

const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1", "::1"]);

// Bancos gerenciados (como o Neon) exigem SSL; o Postgres local do Docker não
// tem SSL habilitado. Se a URL trouxer `sslmode`, o `pg` usa o que ela pedir.
function shouldUseSSL(host) {
  return !LOCAL_HOSTS.has(host);
}

export function getConnectionConfig() {
  // Quando existe uma `DATABASE_URL` (por exemplo, na Vercel), ela tem
  // preferência sobre as credenciais separadas.
  if (process.env.DATABASE_URL) {
    const { hostname } = new URL(process.env.DATABASE_URL);

    return {
      connectionString: process.env.DATABASE_URL,
      ssl: shouldUseSSL(hostname.replace(/^\[|\]$/g, "")),
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: Number(process.env.POSTGRES_PORT),
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
    ssl: shouldUseSSL(process.env.POSTGRES_HOST),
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
