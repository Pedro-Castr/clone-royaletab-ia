import { query } from "@/infra/database";

export const dynamic = "force-dynamic";

export async function GET() {
  const updatedAt = new Date().toISOString();

  // Em sequência, para que as outras consultas não entrem na contagem de conexões abertas.
  const versao = await query("SHOW server_version;");
  const maxConexoes = await query("SHOW max_connections;");
  const conexoesAbertas = await query({
    text: "SELECT count(*)::int AS total FROM pg_stat_activity WHERE datname = $1;",
    values: [process.env.POSTGRES_DB],
  });

  return Response.json({
    updated_at: updatedAt,
    dependencies: {
      database: {
        // ERRO PROPOSITAL: versão errada.
        version: "18.0",
        max_connections: Number(maxConexoes.rows[0].max_connections),
        opened_connections: conexoesAbertas.rows[0].total,
      },
    },
  });
}
