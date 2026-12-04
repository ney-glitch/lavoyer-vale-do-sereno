"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { site, type Painel } from "@/site.config";
import { Logo } from "@/components/Logo";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { IconeWhatsApp } from "@/components/Icones";

// A abertura funciona como um palco: o menu troca o conteúdo no lugar (com transição curta)
// em vez de rolar a página. O painel aberto fica no endereço (#horarios etc.) para poder ser compartilhado.
const PAINEIS: Painel[] = ["inicio", "unidade", "aula", "horarios", "chegar"];

function painelDoEndereco(): Painel {
  const h = window.location.hash.replace("#", "") as Painel;
  return PAINEIS.includes(h) ? h : "inicio";
}

function Voltar({ rotulo, onClick }: { rotulo: string; onClick: () => void }) {
  return (
    <button type="button" className="voltar" onClick={onClick}>
      <span aria-hidden="true">←</span> {rotulo}
    </button>
  );
}

function Agendar({ local, className }: { local: string; className?: string }) {
  const { unidade, mensagem, textos } = site;
  return (
    <BotaoWhatsApp local={local} unidade={unidade.slug} numero={unidade.whatsapp} mensagem={mensagem} className={className ?? "botao botao-laranja"}>
      <IconeWhatsApp />
      {textos.agendar}
    </BotaoWhatsApp>
  );
}

function ListaHorarios() {
  return (
    <dl className="horarios-lista">
      {site.unidade.horarios.map((h) => (
        <div key={h.dias}>
          <dt>{h.dias}</dt>
          <dd>{h.horas}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Palco() {
  const { hero, paineis, unidadePainel, aula, experimental, horariosPainel, chegarPainel, unidade, textos } = site;
  const [painel, setPainel] = useState<Painel>("inicio");

  useEffect(() => {
    const sync = () => setPainel(painelDoEndereco());
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const abrir = useCallback((p: Painel) => {
    setPainel(p);
    const url = p === "inicio" ? window.location.pathname : `#${p}`;
    window.history.pushState(null, "", url);
    const palco = document.getElementById("palco");
    if (palco && palco.getBoundingClientRect().top < -40) palco.scrollIntoView({ behavior: "smooth" });
    requestAnimationFrame(() => document.getElementById(`painel-${p}`)?.focus({ preventScroll: true }));
  }, []);

  const enderecoCompleto = `${unidade.endereco}, ${unidade.bairro}, ${unidade.cidade} (${unidade.uf})`;

  return (
    <section id="palco" className="palco" data-painel={painel}>
      <header className="topo">
        <div className="topo-dentro">
          <button type="button" className="topo-logo" onClick={() => abrir("inicio")}>
            <Logo />
          </button>
          <nav className="topo-nav" aria-label={textos.navRotulo}>
            {paineis.menu.map((m) => (
              <button key={m.id} type="button" onClick={() => abrir(m.id)} aria-current={painel === m.id ? "true" : undefined}>
                {m.rotulo}
              </button>
            ))}
          </nav>
          <Agendar local="topo" className="botao botao-claro topo-cta" />
        </div>
      </header>

      <div className="palco-fotos" aria-hidden="true">
        {PAINEIS.map((p) => (
          <Image
            key={p}
            src={paineis.fotos[p].src}
            alt=""
            fill
            priority={p === "inicio"}
            sizes="(max-width: 860px) 100vw, 44vw"
            className={painel === p ? "ativa" : undefined}
            style={"posicao" in paineis.fotos[p] ? { objectPosition: (paineis.fotos[p] as { posicao: string }).posicao } : undefined}
          />
        ))}
      </div>

      <div className="palco-conteudo">
        {painel === "inicio" && (
          <div id="painel-inicio" className="painel" tabIndex={-1}>
            <p className="painel-local">
              {unidade.bairro}, {unidade.cidade} ({unidade.uf})
            </p>
            <h1>{hero.titulo}</h1>
            <p className="hero-lead">{hero.texto}</p>
            <div className="hero-acoes" id="hero-acoes">
              <Agendar local="hero" />
            </div>
            <ul className="hero-fatos">
              <li>
                <button type="button" onClick={() => abrir("chegar")}>
                  {unidade.endereco}
                </button>
              </li>
              <li>
                <button type="button" onClick={() => abrir("horarios")}>
                  {unidade.horariosResumo}
                </button>
              </li>
            </ul>
            <ul className="palco-menu">
              {paineis.menu.map((m) => (
                <li key={m.id}>
                  <button type="button" onClick={() => abrir(m.id)}>
                    {m.rotulo}
                    <span aria-hidden="true">→</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {painel === "unidade" && (
          <div id="painel-unidade" className="painel" tabIndex={-1}>
            <Voltar rotulo={textos.voltar} onClick={() => abrir("inicio")} />
            <h2>{unidadePainel.titulo}</h2>
            <p className="painel-texto">{unidadePainel.texto}</p>
            <ul className="pontos-lista">
              {unidadePainel.pontos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="painel-acoes">
              <Agendar local="painel-unidade" />
              <a href={unidadePainel.kids.url} target="_blank" rel="noopener" className="link-claro">
                {unidadePainel.kids.rotulo}
              </a>
            </div>
          </div>
        )}

        {painel === "aula" && (
          <div id="painel-aula" className="painel" tabIndex={-1}>
            <Voltar rotulo={textos.voltar} onClick={() => abrir("inicio")} />
            <h2>{aula.titulo}</h2>
            <ul className="painel-itens">
              {aula.itens.map((it) => (
                <li key={it.titulo}>
                  <h3>{it.titulo}</h3>
                  <p>{it.texto}</p>
                </li>
              ))}
            </ul>
            <h3 className="painel-subtitulo">{experimental.titulo}</h3>
            <ol className="passos">
              {experimental.passos.map((p, i) => (
                <li key={p}>
                  <span className="passo-num">{i + 1}</span>
                  <p>{p}</p>
                </li>
              ))}
            </ol>
            <Agendar local="painel-aula" />
          </div>
        )}

        {painel === "horarios" && (
          <div id="painel-horarios" className="painel" tabIndex={-1}>
            <Voltar rotulo={textos.voltar} onClick={() => abrir("inicio")} />
            <h2>{horariosPainel.titulo}</h2>
            <ListaHorarios />
            <p className="painel-texto">{horariosPainel.nota}</p>
            <Agendar local="painel-horarios" />
          </div>
        )}

        {painel === "chegar" && (
          <div id="painel-chegar" className="painel" tabIndex={-1}>
            <Voltar rotulo={textos.voltar} onClick={() => abrir("inicio")} />
            <h2>{chegarPainel.titulo}</h2>
            <p className="endereco-grande">{enderecoCompleto}</p>
            <p className="painel-texto">{chegarPainel.texto}</p>
            <div className="painel-acoes">
              <a href={unidade.mapa} target="_blank" rel="noopener" className="botao botao-claro">
                {textos.abrirMapa}
              </a>
              <Agendar local="painel-chegar" className="botao botao-laranja" />
            </div>
            <div className="mapa-painel">
              <iframe src={unidade.mapaEmbed} title={textos.mapaTitulo} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export { ListaHorarios };
