import dados from '../content/locais.json';

// Tipagem explícita: com "regioes": [] o JSON seria inferido como never[].
export type Academia = { nome: string; endereco: string; lat: number; lng: number };
export type Regiao = { nome: string; lat: number; lng: number; raioMetros: number };

export const locais = dados as typeof dados & { academias: Academia[]; regioes: Regiao[]; atendimentoCasa?: string };
