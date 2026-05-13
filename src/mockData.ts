import { ConsolidadoMensal } from './types';

export const initialData: ConsolidadoMensal[] = [
  // Maio 2026 (Mês Atual)
  { id: 'maio-1', ano_mes: '2026-05', tipo: 'Receitas', grupo: 'Rendimento', categoria: 'Salário Principal', valor_orcado: 7500, valor_real: 7500, icone: 'Banknote' },
  
  // Habitação e Utilidades
  { id: 'maio-h1', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Prestação da casa', valor_orcado: 1200, valor_real: 1200, icone: 'Home' },
  { id: 'maio-h2', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Condomínio', valor_orcado: 350, valor_real: 350, icone: 'Home' },
  { id: 'maio-h3', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Luz', valor_orcado: 150, valor_real: 150, icone: 'Zap' },
  { id: 'maio-h4', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Água', valor_orcado: 80, valor_real: 80, icone: 'Droplets' },
  { id: 'maio-h5', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Internet', valor_orcado: 115, valor_real: 115, icone: 'Wifi' },
  { id: 'maio-h6', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Gás', valor_orcado: 60, valor_real: 60, icone: 'Flame' },
  
  // Compromissos Financeiros, Saúde e Pessoais
  { id: 'maio-c1', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Saúde e Pessoal', categoria: 'Plano de Saúde', valor_orcado: 500, valor_real: 500, icone: 'ShieldPlus' },
  { id: 'maio-c2', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Financeiro', categoria: 'Dívidas Bancárias', valor_orcado: 80.82, valor_real: 80.82, icone: 'Landmark' },
  { id: 'maio-c3', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Impostos', categoria: 'MEI Samuel', valor_orcado: 80.90, valor_real: 80.90, icone: 'FileText' },
  { id: 'maio-c4', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Pessoal', categoria: 'Celular', valor_orcado: 40, valor_real: 40, icone: 'Smartphone' },
  { id: 'maio-c5', ano_mes: '2026-05', tipo: 'Gastos Fixos', grupo: 'Doações', categoria: 'Dízimo', valor_orcado: 400, valor_real: 400, icone: 'Heart' },

  // Cartão de Crédito (Nova categoria)
  { id: 'abril-cc1', ano_mes: '2026-04', tipo: 'Cartão de Crédito', grupo: 'Consumo', categoria: 'Compras Online', valor_orcado: 1500, valor_real: 1600, icone: 'CreditCard' },
  { id: 'abril-cc2', ano_mes: '2026-04', tipo: 'Cartão de Crédito', grupo: 'Lazer e Lanches', categoria: 'Restaurante', valor_orcado: 500, valor_real: 550, icone: 'Utensils' },

  { id: 'maio-cc1', ano_mes: '2026-05', tipo: 'Cartão de Crédito', grupo: 'Consumo', categoria: 'Compras Online', valor_orcado: 1600, valor_real: null, icone: 'CreditCard' },
  { id: 'maio-cc2', ano_mes: '2026-05', tipo: 'Cartão de Crédito', grupo: 'Lazer e Lanches', categoria: 'Restaurante', valor_orcado: 550, valor_real: null, icone: 'Utensils' },
  { id: 'maio-v2', ano_mes: '2026-05', tipo: 'Gastos Variáveis', grupo: 'Consumo', categoria: 'Supermercado', valor_orcado: 600, valor_real: null, icone: 'ShoppingCart' },
  { id: 'maio-v3', ano_mes: '2026-05', tipo: 'Gastos Variáveis', grupo: 'Lazer e Lanches', categoria: 'Lanche', valor_orcado: 200, valor_real: null, icone: 'Utensils' },
  { id: 'maio-v4', ano_mes: '2026-05', tipo: 'Gastos Variáveis', grupo: 'Transporte', categoria: 'Combustível', valor_orcado: 250, valor_real: null, icone: 'Car' },
  { id: 'maio-v5', ano_mes: '2026-05', tipo: 'Gastos Variáveis', grupo: 'Saúde e Farmácia', categoria: 'Farmácia', valor_orcado: 150, valor_real: null, icone: 'Pill' },

  // Temporários
  { id: 'maio-t1', ano_mes: '2026-05', tipo: 'Gastos Variáveis', grupo: 'Temporário/Parcelado', categoria: 'Robô Aspirador (4/5)', valor_orcado: 303.80, valor_real: null, icone: 'Bot' },
  { id: 'maio-t2', ano_mes: '2026-05', tipo: 'Gastos Variáveis', grupo: 'Temporário/Parcelado', categoria: 'Manutenção Veículo', valor_orcado: 316, valor_real: null, icone: 'Wrench' },

  // Abril 2026 (Mês Anterior - base)
  { id: 'abril-1', ano_mes: '2026-04', tipo: 'Receitas', grupo: 'Rendimento', categoria: 'Salário Principal', valor_orcado: 7500, valor_real: 7500, icone: 'Banknote' },
  
  { id: 'abril-h1', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Prestação da casa', valor_orcado: 1200, valor_real: 1200, icone: 'Home' },
  { id: 'abril-h2', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Condomínio', valor_orcado: 350, valor_real: 330, icone: 'Home' },
  { id: 'abril-h3', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Luz', valor_orcado: 150, valor_real: 120, icone: 'Zap' },
  { id: 'abril-h4', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Água', valor_orcado: 80, valor_real: 90, icone: 'Droplets' },
  { id: 'abril-h5', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Internet', valor_orcado: 115, valor_real: 115, icone: 'Wifi' },
  { id: 'abril-h6', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Habitação e Utilidades', categoria: 'Gás', valor_orcado: 60, valor_real: 65, icone: 'Flame' },
  
  { id: 'abril-c1', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Saúde e Pessoal', categoria: 'Plano de Saúde', valor_orcado: 500, valor_real: 480, icone: 'ShieldPlus' },
  { id: 'abril-c2', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Financeiro', categoria: 'Dívidas Bancárias', valor_orcado: 80.82, valor_real: 80.82, icone: 'Landmark' },
  { id: 'abril-c3', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Impostos', categoria: 'MEI Samuel', valor_orcado: 80.90, valor_real: 80.90, icone: 'FileText' },
  { id: 'abril-c4', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Pessoal', categoria: 'Celular', valor_orcado: 40, valor_real: 40, icone: 'Smartphone' },
  { id: 'abril-c5', ano_mes: '2026-04', tipo: 'Gastos Fixos', grupo: 'Doações', categoria: 'Dízimo', valor_orcado: 400, valor_real: 400, icone: 'Heart' },

  { id: 'abril-v2', ano_mes: '2026-04', tipo: 'Gastos Variáveis', grupo: 'Consumo', categoria: 'Supermercado', valor_orcado: 600, valor_real: 650, icone: 'ShoppingCart' },
  { id: 'abril-v3', ano_mes: '2026-04', tipo: 'Gastos Variáveis', grupo: 'Lazer e Lanches', categoria: 'Lanche', valor_orcado: 200, valor_real: 280, icone: 'Utensils' },
  { id: 'abril-v4', ano_mes: '2026-04', tipo: 'Gastos Variáveis', grupo: 'Transporte', categoria: 'Combustível', valor_orcado: 250, valor_real: 220, icone: 'Car' },
  { id: 'abril-v5', ano_mes: '2026-04', tipo: 'Gastos Variáveis', grupo: 'Saúde e Farmácia', categoria: 'Farmácia', valor_orcado: 150, valor_real: 110, icone: 'Pill' },

  { id: 'abril-t1', ano_mes: '2026-04', tipo: 'Gastos Variáveis', grupo: 'Temporário/Parcelado', categoria: 'Robô Aspirador (3/5)', valor_orcado: 303.80, valor_real: 303.80, icone: 'Bot' },
];