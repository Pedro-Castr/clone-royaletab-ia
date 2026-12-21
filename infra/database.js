import { Client } from "pg";

// Prefere a DATABASE_URL, quando existir, às credenciais separadas.
// Com ela o SSL vem ligado; um `sslmode` na própria URL tem prioridade.
function configuracao() {
  if (process.env.DATABASE_URL) {
    return { connectionString: process.env.DATABASE_URL, ssl: true };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e a fecha em seguida, para não deixar conexões penduradas.
export async function query(consulta) {
  const client = new Client(configuracao());

  await client.connect();
  try {
    return await client.query(consulta);
  } finally {
    await client.end();
  }
}
