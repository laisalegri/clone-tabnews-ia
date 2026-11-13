import { Suspense } from "react";
import Confete from "./components/Confete";

// Garante que o total seja buscado na API a cada acesso.
export const dynamic = "force-dynamic";

// Evita que uma API lenta segure a resposta indefinidamente.
const TEMPO_LIMITE_MS = 5000;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new",
      { cache: "no-store", signal: AbortSignal.timeout(TEMPO_LIMITE_MS) },
    );

    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  const total = await buscarTotalDeConteudos();

  if (total === null) {
    return "Não foi possível carregar o total de conteúdos agora.";
  }

  return (
    <>
      <strong>{total.toLocaleString("pt-BR")}</strong> conteúdos publicados no
      TabNews
    </>
  );
}

export default function Home() {
  return (
    <main className="em-construcao">
      <Confete />
      <p className="marca">TabNews · curso.dev</p>
      <h1>Em construção</h1>
      <p className="descricao">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto
      </p>
      <p className="total">
        <Suspense fallback="Carregando total de conteúdos…">
          <TotalDeConteudos />
        </Suspense>
      </p>
      <a
        className="botao"
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
      >
        Visitar o TabNews
      </a>
    </main>
  );
}
