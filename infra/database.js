import { Client } from "pg";

// Usa a DATABASE_URL quando ela existe (ex.: Neon no Preview da Vercel),
// sempre com SSL. Senão, monta a conexão com as credenciais separadas
// do Postgres local, sem SSL.
function configuracaoDaConexao() {
  if (process.env.DATABASE_URL) {
    return {
      connectionString: process.env.DATABASE_URL,
      ssl: true,
    };
  }

  return {
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  };
}

// Abre uma conexão por consulta e sempre a encerra no fim.
async function query(consulta) {
  const client = new Client(configuracaoDaConexao());

  await client.connect();

  try {
    return await client.query(consulta);
  } finally {
    await client.end();
  }
}

const database = { query };

export default database;
