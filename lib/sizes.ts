import fs from "node:fs";
import path from "node:path";

// Calcula o "sizes" de uma foto que preenche uma caixa com object-fit: cover.
// Quando a foto é mais larga que a caixa (paisagem numa caixa em pé), o corte usa só o meio da foto,
// então o navegador precisa baixar uma versão mais larga que a caixa, senão a foto aparece ampliada e borrada.
// Roda só no build (a página é estática), lendo as medidas do próprio JPEG em public/.

const cache = new Map<string, number>();

function proporcaoJpeg(src: string): number {
  const salvo = cache.get(src);
  if (salvo) return salvo;
  let proporcao = 1;
  try {
    const buf = fs.readFileSync(path.join(process.cwd(), "public", src));
    let i = 2;
    while (i < buf.length) {
      if (buf[i] !== 0xff) break;
      const marcador = buf[i + 1];
      const tamanho = buf.readUInt16BE(i + 2);
      // SOF0 a SOF15 (exceto DHT, JPG e DAC) trazem altura e largura
      if (marcador >= 0xc0 && marcador <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marcador)) {
        const altura = buf.readUInt16BE(i + 5);
        const largura = buf.readUInt16BE(i + 7);
        proporcao = largura / altura;
        break;
      }
      i += 2 + tamanho;
    }
  } catch {
    // sem a foto, fica a proporção 1 (sizes igual ao tamanho da caixa)
  }
  cache.set(src, proporcao);
  return proporcao;
}

type Caixa = {
  /** largura da caixa no computador, em px */
  desktop: number;
  /** proporção largura/altura da caixa no computador */
  aspectoDesktop: number;
  /** largura da caixa no celular, em vw */
  mobileVw: number;
  /** proporção largura/altura da caixa no celular */
  aspectoMobile: number;
};

export function sizesCobrindo(src: string, caixa: Caixa): string {
  const foto = proporcaoJpeg(src);
  const fatorDesktop = Math.max(1, foto / caixa.aspectoDesktop);
  const fatorMobile = Math.max(1, foto / caixa.aspectoMobile);
  const mobile = Math.min(300, Math.ceil(caixa.mobileVw * fatorMobile));
  const desktop = Math.ceil(caixa.desktop * fatorDesktop);
  return `(max-width: 860px) ${mobile}vw, ${desktop}px`;
}

// Caixas usadas nas páginas (mesmas proporções do globals.css)
export const CAIXAS = {
  conheca: { desktop: 480, aspectoDesktop: 4 / 5, mobileVw: 100, aspectoMobile: 4 / 3.4 },
  aula: { desktop: 520, aspectoDesktop: 4 / 5, mobileVw: 100, aspectoMobile: 4 / 3.4 },
  frase: { desktop: 380, aspectoDesktop: 3 / 4, mobileVw: 33, aspectoMobile: 3 / 4 },
  pais: { desktop: 560, aspectoDesktop: 4 / 4.4, mobileVw: 100, aspectoMobile: 4 / 3.2 },
  unidade: { desktop: 300, aspectoDesktop: 4 / 3, mobileVw: 80, aspectoMobile: 4 / 3 },
} satisfies Record<string, Caixa>;
