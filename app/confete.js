"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Carrega a biblioteca só no navegador, fora do bundle inicial da página.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [terminou, setTerminou] = useState(false);

  useEffect(() => {
    if (
      terminou ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const atualizar = () =>
      setTamanho({ width: window.innerWidth, height: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, [terminou]);

  if (!tamanho || terminou) return null;

  return (
    <Confetti
      {...tamanho}
      recycle={false}
      numberOfPieces={400}
      // Remove o canvas e o listener de resize quando a animação termina.
      onConfettiComplete={() => setTerminou(true)}
    />
  );
}
