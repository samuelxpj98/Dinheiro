export const GRUPO_COLORS: Record<string, string> = {
  'Habitação e Utilidades': '#005ac1', // Primary Blue
  'Saúde e Pessoal': '#006b59', // Green
  'Financeiro': '#ba1a1a', // Red
  'Impostos': '#6b5c3f', // Brownish
  'Pessoal': '#785900', // Yellowish brown
  'Doações': '#5ddbbe', // Cyan/Teal
  'Consumo': '#9b4054', // Pinkish red
  'Lazer e Lanches': '#737685', // Gray
  'Transporte': '#0c56d0', // Bright Blue
  'Saúde e Farmácia': '#008b69', // Bright Green
  'Temporário/Parcelado': '#851800', // Dark Orange/Red
  'Rendimento': '#006b59',
  'Outros': '#333333'
};

const DEFAULT_COLORS = ['#005ac1', '#006b59', '#ba1a1a', '#6b5c3f', '#785900', '#5ddbbe', '#9b4054', '#737685', '#0c56d0'];

export const getGrupoColor = (grupo: string, index?: number): string => {
  if (GRUPO_COLORS[grupo]) return GRUPO_COLORS[grupo];
  if (index !== undefined) return DEFAULT_COLORS[index % DEFAULT_COLORS.length];
  return DEFAULT_COLORS[0];
};
