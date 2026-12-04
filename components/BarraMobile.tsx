"use client";
import { useEffect, useState } from "react";

// Barra fixa do celular: aparece quando a abertura sai da tela e mostra o botão de agendar.
export function BarraMobile({ alvo, children }: { alvo: string; children: React.ReactNode }) {
  const [visivel, setVisivel] = useState(false);
  useEffect(() => {
    const el = document.getElementById(alvo);
    if (!el) return;
    const o = new IntersectionObserver(([e]) => setVisivel(!e.isIntersecting), { threshold: 0.05 });
    o.observe(el);
    return () => o.disconnect();
  }, [alvo]);
  return (
    <div className="barra-mobile-wrap" data-visivel={visivel}>
      {children}
    </div>
  );
}
