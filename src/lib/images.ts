import type { ImageMetadata } from 'astro';

// Fotos ficam em src/assets/ para serem otimizadas no build (WebP/AVIF, srcset).
// Nos JSON, use o caminho relativo a src/assets, ex.: "breno/hero.jpg".
const arquivos = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/**/*.{jpg,jpeg,png,webp,avif}',
  { eager: true },
);

export function imagem(caminho: string): ImageMetadata {
  const mod = arquivos[`/src/assets/${caminho.replace(/^\/+/, '')}`];
  if (!mod) {
    throw new Error(`Imagem não encontrada em src/assets/: "${caminho}"`);
  }
  return mod.default;
}

export const temImagem = (caminho?: string | null) =>
  !!caminho && !!arquivos[`/src/assets/${caminho.replace(/^\/+/, '')}`];
