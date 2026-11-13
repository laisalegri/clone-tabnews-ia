"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega a biblioteca só no navegador, fora do bundle inicial da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (terminou) return;

    function atualizarTamanho() {
      setTamanho({ largura: window.innerWidth, altura: window.innerHeight });
    }

    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho, { passive: true });
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, [terminou]);

  if (!tamanho || terminou) return null;

  return (
    <Confetti
      width={tamanho.largura}
      height={tamanho.altura}
      recycle={false}
      numberOfPieces={500}
      onConfettiComplete={() => setTerminou(true)}
    />
  );
}
