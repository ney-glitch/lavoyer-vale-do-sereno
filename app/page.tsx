import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";
import { sizesCobrindo, CAIXAS } from "@/lib/sizes";
import { Logo } from "@/components/Logo";
import { Intro } from "@/components/Intro";
import { AbrirUnidade, ControlePainel, Voltar } from "@/components/PainelCapa";
import { Animacoes } from "@/components/Animacoes";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { BarraMobile } from "@/components/BarraMobile";
import { IconeWhatsApp } from "@/components/Icones";

function Seta() {
  return (
    <span className="seta" aria-hidden="true">
      →
    </span>
  );
}

// Todo agendamento vai direto ao WhatsApp da unidade (é o clique que o GTM conta como conversão)
function Agendar({ local, className, children }: { local: string; className: string; children: React.ReactNode }) {
  const { unidade, mensagem } = site;
  return (
    <BotaoWhatsApp local={local} unidade={unidade.slug} numero={unidade.whatsapp} mensagem={mensagem} className={className}>
      {children}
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

export default function Home() {
  const { hero, unidadeCapa, unidadePainel, aula, experimental, metodologia, graduacao, perguntas, textos, unidade, mensagem } = site;
  const enderecoCompleto = `${unidade.endereco}, ${unidade.bairro}, ${unidade.cidade} (${unidade.uf})`;

  return (
    <>
      <Intro />
      <main>
        {/* Capa: headline sobre a foto e três cartões flutuando por cima, no modelo do site da rede */}
        <section id="capa" className="capa" data-painel="inicio">
          <header className="topo">
            <a href="#capa" className="topo-logo" aria-label={`Lavoyer Calistenia, unidade ${site.unidade.nome}, início`}>
              <Logo />
            </a>
            <nav className="topo-nav" aria-label={textos.navRotulo}>
              <AbrirUnidade>{textos.nav.unidade}</AbrirUnidade>
              <a href="#conheca">{textos.nav.metodologia}</a>
              <a href="#graduacao">{textos.nav.graduacao}</a>
              <a href="#duvidas">{textos.nav.duvidas}</a>
            </nav>
            <Agendar local="topo" className="botao botao-claro topo-cta">
              {hero.cta}
            </Agendar>
          </header>

          <div className="capa-foto">
            <Image
              src={hero.foto.src}
              alt={hero.foto.alt}
              fill
              priority
              sizes="(max-width: 860px) 100vw, 62vw"
              style={{ objectPosition: hero.foto.posicao }}
            />
          </div>

          <div className="capa-conteudo capa-inicio">
            <h1 className="capa-titulo">{hero.titulo}</h1>
            <ul className="cartoes" id="hero-acoes">
              {hero.cartoes.map((c, i) => {
                const miolo = (
                  <>
                    <span className="cartao-texto">
                      <span className="cartao-etiqueta">{c.etiqueta}</span>
                      <span className="cartao-titulo">{c.titulo}</span>
                    </span>
                    <Seta />
                  </>
                );
                return (
                  <li key={c.titulo} style={{ "--i": i } as React.CSSProperties}>
                    {c.acao === "agendar" ? (
                      <Agendar local="hero" className="cartao cartao-principal">
                        {miolo}
                      </Agendar>
                    ) : c.acao === "unidade" ? (
                      <AbrirUnidade className="cartao">{miolo}</AbrirUnidade>
                    ) : (
                      <a href={"href" in c ? c.href : "#conheca"} className="cartao">
                        {miolo}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Horários e como chegar: abre no lugar da capa */}
          <div id="painel-unidade" className="capa-conteudo capa-unidades" tabIndex={-1}>
            <div className="painel-unidades painel-unidade">
              <Voltar className="voltar">{textos.voltar}</Voltar>
              <h2>{unidadeCapa.titulo}</h2>
              <ListaHorarios />
              <p className="painel-nota">{unidadeCapa.nota}</p>
              <p className="endereco-grande">{enderecoCompleto}</p>
              <div className="unidade-linha-acoes">
                <Agendar local="painel-unidade" className="botao botao-laranja botao-pequeno">
                  <IconeWhatsApp />
                  {textos.agendar}
                </Agendar>
                <a href={unidade.mapa} target="_blank" rel="noopener" className="link-claro">
                  {textos.abrirMapa}
                </a>
                <a href={site.instagram} target="_blank" rel="noopener" className="link-claro">
                  {textos.instagramUnidade(unidadeCapa.instagram)}
                </a>
              </div>
              <div className="mapa-painel">
                <iframe src={unidade.mapaEmbed} title={textos.mapaTitulo} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>
          </div>
        </section>

        {/* Conheça a Lavoyer: a unidade, os sete níveis (escada que acende) e como é a aula */}
        <section id="conheca" className="secao conheca">
          <div className="secao-dentro">
            <div className="conheca-intro">
              <div>
                <h2 data-revela>{unidadePainel.titulo}</h2>
                <p data-revela>{unidadePainel.texto}</p>
                <ul className="pontos-lista pontos-claro" data-revela>
                  {unidadePainel.pontos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <a href={unidadePainel.kids.url} className="link" data-revela>
                  {unidadePainel.kids.rotulo} <Seta />
                </a>
              </div>
              <div className="conheca-foto" data-revela>
                <Image src={unidadePainel.foto.src} alt={unidadePainel.foto.alt} fill sizes={sizesCobrindo(unidadePainel.foto.src, CAIXAS.conheca)} />
              </div>
            </div>

            <h2 className="escada-titulo" data-revela>
              {metodologia.titulo}
            </h2>
            <ol className="escada" aria-label={metodologia.titulo}>
              {metodologia.niveis.map((n, i) => (
                <li key={n.nome} className="degrau" data-acende style={{ "--i": i } as React.CSSProperties}>
                  <span className="degrau-num">{i + 1}</span>
                  <h3>{n.nome}</h3>
                  <p>{n.texto}</p>
                </li>
              ))}
            </ol>

            <div className="aula">
              <div className="aula-foto" data-revela>
                <Image src={aula.foto.src} alt={aula.foto.alt} fill sizes={sizesCobrindo(aula.foto.src, CAIXAS.aula)} />
              </div>
              <div>
                <h2 data-revela>{aula.titulo}</h2>
                <ul className="aula-itens">
                  {aula.itens.map((it) => (
                    <li key={it.titulo} data-revela>
                      <h3>{it.titulo}</h3>
                      <p>{it.texto}</p>
                    </li>
                  ))}
                </ul>
                <h3 className="passos-titulo" data-revela>
                  {experimental.titulo}
                </h3>
                <ol className="passos">
                  {experimental.passos.map((p, i) => (
                    <li key={p} data-revela>
                      <span className="passo-num">{i + 1}</span>
                      <p>{p}</p>
                    </li>
                  ))}
                </ol>
                <Agendar local="aula" className="botao botao-laranja">
                  {hero.cta}
                </Agendar>
              </div>
            </div>
          </div>
        </section>

        <section id="graduacao" className="secao graduacao">
          <div className="secao-dentro">
            <div className="graduacao-intro">
              <h2 data-revela>{graduacao.titulo}</h2>
              <p data-revela>{graduacao.texto}</p>
            </div>
            <div className="frase-fotos frase-fotos-seis">
              {graduacao.fotos.map((f) => (
                <div key={f.src} className="frase-foto" data-revela>
                  <Image src={f.src} alt={f.alt} fill sizes={sizesCobrindo(f.src, CAIXAS.frase)} />
                </div>
              ))}
            </div>
            <ul className="graduacao-destaques">
              {graduacao.destaques.map((d) => (
                <li key={d.titulo} data-revela>
                  <h3>{d.titulo}</h3>
                  <p>{d.texto}</p>
                </li>
              ))}
            </ul>
            <p className="frase-texto" data-revela>
              {graduacao.frase}
            </p>
          </div>
        </section>

        <section id="duvidas" className="secao duvidas">
          <div className="secao-dentro duvidas-grade">
            <h2 data-revela>{textos.duvidasTitulo}</h2>
            <div>
              {perguntas.map((q) => (
                <details key={q.p} className="pergunta">
                  <summary>{q.p}</summary>
                  <p>{q.r}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="rodape">
        <div className="secao-dentro rodape-grade">
          <div>
            <Logo />
            <p className="rodape-nota">{textos.rodapeNota}</p>
            <a href={site.instagram} target="_blank" rel="noopener" className="rodape-insta">
              {site.instagramHandle}
            </a>
            <a href={site.rede.url} target="_blank" rel="noopener" className="rodape-insta">
              {site.rede.rotulo}
            </a>
          </div>
          <ul className="rodape-unidades">
            <li>
              <strong>{unidade.nome}</strong>
              <span>{enderecoCompleto}</span>
            </li>
            <li>
              <strong>WhatsApp</strong>
              <BotaoWhatsApp local="rodape" unidade={unidade.slug} numero={unidade.whatsapp} mensagem={mensagem} className="rodape-whats">
                {unidade.whatsappExibicao}
              </BotaoWhatsApp>
            </li>
          </ul>
        </div>
        <div className="secao-dentro rodape-base">
          <span>
            © {new Date().getFullYear()} {site.nomeCompleto}
          </span>
          <Link href="/privacidade">{textos.privacidade}</Link>
        </div>
      </footer>

      <ControlePainel />
      <Animacoes />
      <BarraMobile alvo="capa">
        <Agendar local="barra-mobile" className="barra-mobile">
          {hero.cta}
        </Agendar>
      </BarraMobile>
    </>
  );
}
