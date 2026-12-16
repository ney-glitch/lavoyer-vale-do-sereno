"use client";
import { useEffect } from "react";

// A capa funciona como palco, igual ao site da rede: "Horários e como chegar" troca o conteúdo da própria capa,
// sem levar para baixo na página. O painel aberto fica no endereço (#unidade; #horarios e #chegar, dos links antigos, abrem o mesmo).
const HASHES = ["#unidade", "#horarios", "#chegar"];

function aplicar(aberto: boolean) {
  const capa = document.getElementById("capa");
  if (!capa) return;
  document.documentElement.classList.add("sem-intro"); // ao voltar, os cartões entram sem esperar a abertura
  capa.dataset.painel = aberto ? "unidades" : "inicio"; // mesmo nome de painel do CSS da rede
}

export function abrirUnidade() {
  if (!HASHES.includes(window.location.hash)) history.pushState(null, "", "#unidade");
  aplicar(true);
  const capa = document.getElementById("capa");
  if (capa && capa.getBoundingClientRect().top < -40) window.scrollTo({ top: 0, behavior: "smooth" });
  requestAnimationFrame(() => document.getElementById("painel-unidade")?.focus({ preventScroll: true }));
}

export function voltarInicio() {
  history.pushState(null, "", window.location.pathname);
  aplicar(false);
}

export function ControlePainel() {
  useEffect(() => {
    const sync = () => aplicar(HASHES.includes(window.location.hash));
    if (HASHES.includes(window.location.hash)) sync();
    window.addEventListener("popstate", sync);
    window.addEventListener("hashchange", sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener("hashchange", sync);
    };
  }, []);
  return null;
}

// Link que abre o painel na capa. Mantém o href #unidade para funcionar mesmo antes do JS carregar.
export function AbrirUnidade({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <a
      href="#unidade"
      className={className}
      onClick={(e) => {
        e.preventDefault();
        abrirUnidade();
      }}
    >
      {children}
    </a>
  );
}

export function Voltar({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={voltarInicio}>
      <span aria-hidden="true">←</span> {children}
    </button>
  );
}
