import Image from "next/image";
import Link from "next/link";
import { site } from "@/site.config";
import { Logo } from "@/components/Logo";
import { Palco } from "@/components/Palco";
import { BotaoWhatsApp } from "@/components/BotaoWhatsApp";
import { BarraMobile } from "@/components/BarraMobile";

export default function Home() {
  const { hero, metodologia, graduacao, perguntas, textos, unidade, mensagem } = site;
  const enderecoCompleto = `${unidade.endereco}, ${unidade.bairro}, ${unidade.cidade} (${unidade.uf})`;

  return (
    <>
      <main>
        <Palco />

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
