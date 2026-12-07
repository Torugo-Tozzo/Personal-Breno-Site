import dados from '../content/horarios.json';

export const DIAS = [
  { id: 'seg', curto: 'Seg', nome: 'segunda' },
  { id: 'ter', curto: 'Ter', nome: 'terça' },
  { id: 'qua', curto: 'Qua', nome: 'quarta' },
  { id: 'qui', curto: 'Qui', nome: 'quinta' },
  { id: 'sex', curto: 'Sex', nome: 'sexta' },
  { id: 'sab', curto: 'Sáb', nome: 'sábado' },
] as const;

export type Status = 'livre' | 'ocupado' | null;

const dias = dados.dias as Record<string, Record<string, string> | undefined>;

export const faixas: string[] = [
  ...new Set(Object.values(dias).flatMap((d) => Object.keys(d ?? {}))),
].sort();

export function status(dia: string, hora: string): Status {
  const v = dias[dia]?.[hora];
  return v === 'livre' || v === 'ocupado' ? v : null;
}

/** "18:00" -> "18h", "18:30" -> "18h30" */
export const horaFalada = (h: string) => {
  const [hh, mm] = h.split(':');
  return `${Number(hh)}h${mm && mm !== '00' ? mm : ''}`;
};

/** "2026-12-07" -> "07/12" (sem passar por Date, evita erro de fuso) */
export const atualizadoEm = (() => {
  const [, m, d] = dados.atualizadoEm.split('-');
  return `${d}/${m}`;
})();

export function mensagem(diaNome: string, hora: string) {
  const artigo = diaNome === 'sábado' ? 'no' : 'na';
  return `Oi Breno! Vi que você tem horário livre ${artigo} ${diaNome} às ${horaFalada(hora)}, ainda tá disponível?`;
}
