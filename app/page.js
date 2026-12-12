import Confetti from "./confetti";

const TABNEWS_URL = "https://www.tabnews.com.br";

// O total muda devagar: regenera a página no máximo a cada 60s (ISR),
// em vez de consultar a API do TabNews a cada visita.
export const revalidate = 60;

async function getTotalContents() {
  try {
    const response = await fetch(
      `${TABNEWS_URL}/api/v1/contents?strategy=new&per_page=1`,
      {
        next: { revalidate },
        // Evita que uma API lenta segure a geração da página.
        signal: AbortSignal.timeout(5000),
      },
    );

    if (!response.ok) return null;

    const total = Number(response.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

export default async function Home() {
  const totalContents = await getTotalContents();

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: "1.5rem",
        padding: "2rem",
        boxSizing: "border-box",
        textAlign: "center",
      }}
    >
      <Confetti />

      <h1 style={{ fontSize: "2.5rem", margin: 0 }}>🚧 Em Construção 🚧</h1>

      <p style={{ fontSize: "1.25rem", maxWidth: "40rem", margin: 0 }}>
        Estamos neste exato momento reconstruindo o Tabnews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>

      <p style={{ fontSize: "1.1rem", margin: 0 }}>
        {totalContents === null ? (
          "Não foi possível carregar o total de conteúdos publicados no TabNews."
        ) : (
          <>
            Total de conteúdos publicados no TabNews:{" "}
            <strong>{totalContents.toLocaleString("pt-BR")}</strong>
          </>
        )}
      </p>

      <a href={TABNEWS_URL} target="_blank" rel="noopener noreferrer">
        Acesse o site oficial do TabNews
      </a>
    </main>
  );
}
