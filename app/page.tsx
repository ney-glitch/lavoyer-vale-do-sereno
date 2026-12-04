import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";
import { Logo } from "@/components/Logo";
import { Palco, ListaHorarios } from "@/components/Palco";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { BarraMobile } from "@/components/BarraMobile";
import { IconeWhatsApp } from "@/components/Icones";

export default function Home() {
  const { hero, galeria, metodologia, graduacao, kids, perguntas, textos, unidade, mensagem } = site;
  const enderecoCompleto = `${unidade.endereco}, ${unidade.bairro}, ${unidade.cidade} (${unidade.uf})`;

  return (
    <>
      <main>
        <Palco />

        <section id="galeria" className="secao galeria">
          <div className="secao-dentro">
            <div className="galeria-intro">
              <h2>{textos.galeriaTitulo}</h2>
              <p>{textos.galeriaTexto}</p>
            </div>
            <ul className="galeria-grade">
              {galeria.map((f, i) => (
                <li key={f.src} className="galeria-item" style={{ "--i": i } as React.CSSProperties}>
                  <Image src={f.src} alt={f.alt} fill sizes="(max-width: 860px) 50vw, 25vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="graduacao" className="secao graduacao">
          <div className="secao-dentro">
            <div className="graduacao-intro">
              <h2>{graduacao.titulo}</h2>
              <p>{graduacao.texto}</p>
            </div>
            <ol className="escada" aria-label={graduacao.titulo}>
              {metodologia.niveis.map((n, i) => (
                <li key={n.nome} className="degrau" style={{ "--i": i } as React.CSSProperties}>
                  <span className="degrau-num">{i + 1}</span>
                  <h3>{n.nome}</h3>
                  <p>{n.texto}</p>
                </li>
              ))}
            </ol>
            <ul className="graduacao-destaques">
              {graduacao.destaques.map((d) => (
                <li key={d.titulo}>
                  <h3>{d.titulo}</h3>
                  <p>{d.texto}</p>
                </li>
              ))}
            </ul>
            <div className="frase-fotos">
              {graduacao.fotos.map((f) => (
                <div key={f.src} className="frase-foto">
                  <Image src={f.src} alt={f.alt} fill sizes="(max-width: 860px) 33vw, 380px" />
                </div>
              ))}
            </div>
            <p className="frase-texto">{graduacao.frase}</p>
          </div>
        </section>

        <section id="local" className="secao local">
          <div className="secao-dentro local-grade">
            <div className="local-info">
              <h2>{textos.localTitulo}</h2>
              <p className="local-endereco">{enderecoCompleto}</p>
              <h3>{textos.horariosTitulo}</h3>
              <ListaHorarios />
              <div className="local-acoes">
                <BotaoWhatsApp local="local" unidade={unidade.slug} numero={unidade.whatsapp} mensagem={mensagem} className="botao botao-laranja">
                  <IconeWhatsApp />
                  {textos.agendar}
                </BotaoWhatsApp>
                <a href={unidade.mapa} target="_blank" rel="noopener" className="link-escuro">
                  {textos.abrirMapa}
                </a>
              </div>
            </div>
            <div className="local-mapa">
              <iframe src={unidade.mapaEmbed} title={`Mapa: ${enderecoCompleto}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
          </div>
        </section>

        <section id="kids" className="secao kids-bloco">
          <div className="secao-dentro kids-grade">
            <div className="kids-foto">
              <Image src={kids.foto.src} alt={kids.foto.alt} fill sizes="(max-width: 860px) 100vw, 50vw" />
            </div>
            <div>
              <h2>{kids.titulo}</h2>
              <p>{kids.texto}</p>
              <a href={kids.url} target="_blank" rel="noopener" className="botao botao-escuro">
                {kids.cta}
              </a>
            </div>
          </div>
        </section>

        <section id="duvidas" className="secao duvidas">
          <div className="secao-dentro duvidas-grade">
            <h2>{textos.duvidasTitulo}</h2>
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

      <BarraMobile alvo="palco">
        <BotaoWhatsApp local="barra-mobile" unidade={unidade.slug} numero={unidade.whatsapp} mensagem={mensagem} className="barra-mobile">
          {hero.cta}
        </BotaoWhatsApp>
      </BarraMobile>
    </>
  );
}
