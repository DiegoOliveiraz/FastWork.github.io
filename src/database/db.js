import { neon } from '@neondatabase/serverless';

const dbUrl = process.env.DB_URL || process.env.DATABASE_URL;

if (!dbUrl) {
  throw new Error(
    'DB_URL não definida. Copie a connection string do painel do Neon (Dashboard > Connection Details) e configure DB_URL no arquivo .env.'
  );
}

// `neon()` cria um cliente HTTP sem estado — ideal para funções serverless
// (Vercel), porque não mantém conexão TCP aberta entre invocações.
const sql = neon(dbUrl);

export default sql;