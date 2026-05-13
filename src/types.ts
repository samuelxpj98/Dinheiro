export type TipoTransacao = 'Receitas' | 'Gastos Fixos' | 'Gastos Variáveis' | 'Cartão de Crédito';

export interface ConsolidadoMensal {
  id: string; // ID interno da linha
  ano_mes: string; // Ex: '2026-05'
  tipo: TipoTransacao;
  grupo: string; // Ex: 'Moradia', 'Alimentação'
  categoria: string; // Ex: 'Aluguer', 'Supermercado'
  valor_orcado: number;
  valor_real: number | null;
  icone: string; // Referência ao ícone (ex: lucide-react)
  ordem?: number; // Order index to permit sorting
}
