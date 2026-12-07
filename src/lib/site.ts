import site from '../content/site.json';

/** Link do WhatsApp com mensagem pré-preenchida. Usado por todos os botões. */
export function waLink(mensagem: string = site.mensagemWhatsapp): string {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

/** Cor de texto (preto ou branco) com melhor contraste sobre um fundo hex. */
export function textoSobre(hex: string): '#111111' | '#FFFFFF' {
  const h = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // contraste com branco: 1.05/(L+0.05); com preto: (L+0.05)/0.05
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.05 ? '#FFFFFF' : '#111111';
}

/** Placeholder ainda não preenchido ("___", "____"). */
export const pendente = (v?: string | null) => !v || /_{3,}/.test(v);

/** CREF só aparece quando for o número real (não o placeholder 000000). */
export const crefOk = !pendente(site.cref) && !/^0+-/.test(site.cref);

export { site };
