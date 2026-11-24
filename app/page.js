import Confete from "./confete";

const repositorio = "Pedro-Castr/clone-royaletab-ia";
const inicio = new Date("2026-10-24T00:00:00-03:00"); // data do primeiro commit

export const revalidate = 3600;

async function contarCommits() {
  const headers = process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {};

  try {
    const resposta = await fetch(
      `https://api.github.com/repos/${repositorio}/commits?per_page=1`,
      {
        headers,
        next: { revalidate },
        // Não deixa uma lentidão da API do GitHub segurar a renderização da página.
        signal: AbortSignal.timeout(3000),
      },
    );
    if (!resposta.ok) return null;

    const ultimaPagina = resposta.headers
      .get("link")
      ?.match(/[?&]page=(\d+)>; rel="last"/);
    return ultimaPagina
      ? Number(ultimaPagina[1])
      : (await resposta.json()).length;
  } catch {
    return null;
  }
}

// Calculado no servidor a cada revalidação, fora da renderização do componente.
function contarDias() {
  return Math.floor((Date.now() - inicio) / 86_400_000);
}

export default async function Home() {
  const dias = contarDias();
  const commits = await contarCommits();

  return (
    <main className="card">
      <div className="icone">🚧</div>
      <h1>Em construção</h1>
      <p>
        Estamos neste exato momento reconstruindo o TabNews, utilizando os
        passos aprendidos no Curso.dev e usando IA do início ao fim.
      </p>
      <p className="progresso">
        <strong>{dias}</strong> {dias === 1 ? "dia" : "dias"} de construção
        {commits !== null && (
          <>
            {" · "}
            <strong>{commits}</strong> {commits === 1 ? "commit" : "commits"}
          </>
        )}
      </p>
      <a href="https://curso.dev">Ir para a página inicial do curso.dev</a>
      <Confete />
    </main>
  );
}
