import React, { useState } from 'react';
import { 
  CalendarDays, Zap, Banknote, TrendingUp, Home, Wifi, ShoppingCart, 
  Utensils, ChevronDown, ChevronUp, Plus, Trash2, X, Droplets, Flame, ShieldPlus, 
  Landmark, FileText, Smartphone, Heart, CreditCard, Car, Pill, Bot, 
  Wrench, Grid, Headphones, Gift, Coffee, Bus, ArrowUp, ArrowDown 
} from 'lucide-react';
import { ConsolidadoMensal, TipoTransacao } from '../types';
import { getGrupoColor, GRUPO_COLORS } from '../constants';

export const ICONS_LIST = [
  { name: 'Banknote', icon: Banknote },
  { name: 'TrendingUp', icon: TrendingUp },
  { name: 'Home', icon: Home },
  { name: 'Wifi', icon: Wifi },
  { name: 'ShoppingCart', icon: ShoppingCart },
  { name: 'Utensils', icon: Utensils },
  { name: 'Zap', icon: Zap },
  { name: 'Droplets', icon: Droplets },
  { name: 'Flame', icon: Flame },
  { name: 'ShieldPlus', icon: ShieldPlus },
  { name: 'Landmark', icon: Landmark },
  { name: 'FileText', icon: FileText },
  { name: 'Smartphone', icon: Smartphone },
  { name: 'Heart', icon: Heart },
  { name: 'CreditCard', icon: CreditCard },
  { name: 'Car', icon: Car },
  { name: 'Pill', icon: Pill },
  { name: 'Bot', icon: Bot },
  { name: 'Wrench', icon: Wrench },
  { name: 'Grid', icon: Grid },
  { name: 'Headphones', icon: Headphones },
  { name: 'Gift', icon: Gift },
  { name: 'Coffee', icon: Coffee },
  { name: 'Bus', icon: Bus },
];

const iconsMap: Record<string, React.FC<any>> = ICONS_LIST.reduce((acc, curr) => ({...acc, [curr.name]: curr.icon}), {});

export default function TabTransacoes({
  periodo,
  setPeriodo,
  entradasGlobais,
  setEntradasGlobais,
  setToastMsg,
  loading,
  handleSalvar
}: any) {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showPeriodModal, setShowPeriodModal] = useState(false);
  const [editingIconForId, setEditingIconForId] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    'Gastos Fixos': false,
    'Gastos Variáveis': false,
    'Cartão de Crédito': false
  });

  const toggleSection = (title: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  // Get current period's data
  const entradas = entradasGlobais.filter((e: ConsolidadoMensal) => e.ano_mes === periodo);

  const receitas = entradas.filter((e: ConsolidadoMensal) => e.tipo === 'Receitas');
  const despesas = entradas.filter((e: ConsolidadoMensal) => e.tipo !== 'Receitas');
  
  const totalReceitas = receitas.reduce((acc: number, curr: ConsolidadoMensal) => acc + (curr.valor_real !== null ? curr.valor_real : (curr.valor_orcado || 0)), 0);
  const totalGastos = despesas.reduce((acc: number, curr: ConsolidadoMensal) => {
    return acc + (curr.valor_real !== null ? curr.valor_real : (curr.valor_orcado || 0));
  }, 0);
  const saldo = totalReceitas - totalGastos;

  const handleClonarRequest = () => {
    if (entradas.length > Object.keys(receitas).length) { // Check if there are expenses
      setShowConfirmModal(true);
    } else {
      executarClonagem();
    }
  };

  const executarClonagem = React.useCallback(() => {
    // Determine previous month
    const [year, month] = periodo.split('-');
    const prevDate = new Date(Number(year), Number(month) - 2, 1);
    const prevPeriodo = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;

    const prevEntradas = entradasGlobais.filter((e: ConsolidadoMensal) => e.ano_mes === prevPeriodo && e.tipo !== 'Receitas');

    if (prevEntradas.length === 0) {
      setToastMsg("Sem dados no mês anterior para clonar.");
      setTimeout(() => setToastMsg(""), 3000);
      setShowConfirmModal(false);
      return;
    }

    const novoMes = prevEntradas.map((item: ConsolidadoMensal) => {
      const orcado = item.valor_real !== null ? item.valor_real : item.valor_orcado;
      return {
        ...item,
        id: `${periodo}-${Date.now()}-${Math.random()}`,
        ano_mes: periodo,
        valor_orcado: orcado,
        valor_real: null, 
      };
    });

    setEntradasGlobais((prev: ConsolidadoMensal[]) => [...prev.filter(e => e.ano_mes !== periodo || e.tipo === 'Receitas'), ...novoMes]);
    setShowConfirmModal(false);
    setToastMsg("Despesas do mês anterior clonadas automaticamente!");
    setTimeout(() => setToastMsg(""), 3000);
  }, [periodo, entradasGlobais, setEntradasGlobais, setToastMsg]);

  React.useEffect(() => {
    // Auto-clone if no expenses exist for current period, but they do exist for previous
    const expensesCurrent = entradasGlobais.filter((e: ConsolidadoMensal) => e.ano_mes === periodo && e.tipo !== 'Receitas');
    if (expensesCurrent.length === 0) {
      const [year, month] = periodo.split('-');
      const prevDate = new Date(Number(year), Number(month) - 2, 1);
      const prevPeriodo = `${prevDate.getFullYear()}-${String(prevDate.getMonth() + 1).padStart(2, '0')}`;
      const hasPrev = entradasGlobais.some((e: ConsolidadoMensal) => e.ano_mes === prevPeriodo && e.tipo !== 'Receitas');
      
      if (hasPrev) {
        executarClonagem();
      }
    }
  }, [periodo, entradasGlobais.length]); // Dependency on length is enough to avoid infinite loop when cloning happens

  const formatPeriodMenu = (p: string) => {
    if (!p) return 'Mês';
    const [year, month] = p.split('-');
    const date = new Date(Number(year), Number(month) - 1, 1);
    const name = new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(date);
    return `${name} ${year}`;
  };

  const handleUpdateReal = (id: string, novoValor: string) => {
    setEntradasGlobais((prev: ConsolidadoMensal[]) => prev.map(item => 
      item.id === id 
        ? { ...item, valor_real: novoValor === '' ? null : Number(novoValor) }
        : item
    ));
  };

  const formatValue = (val: number) => `R$ ${val.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const getTotalDaSecao = (tipo: TipoTransacao) => {
    return entradasGlobais
      .filter((e: ConsolidadoMensal) => e.ano_mes === periodo && e.tipo === tipo)
      .reduce((acc: number, curr: ConsolidadoMensal) => {
        return acc + (curr.valor_real !== null ? curr.valor_real : (curr.valor_orcado || 0));
      }, 0);
  };

  const adicionarDespesa = (tipo: TipoTransacao) => {
    setEntradasGlobais((prev: ConsolidadoMensal[]) => [...prev, {
      id: `despesa-${Date.now()}`,
      ano_mes: periodo,
      tipo,
      grupo: 'Nova Categoria',
      categoria: '',
      valor_orcado: 0,
      valor_real: null,
      icone: 'Banknote'
    }]);
  };

  const updateDespesa = (id: string, campo: keyof ConsolidadoMensal, valor: any) => {
    setEntradasGlobais((prev: ConsolidadoMensal[]) => prev.map(item => 
      item.id === id ? { ...item, [campo]: valor } : item
    ));
  };

  const removerDespesa = (id: string) => {
    setEntradasGlobais((prev: ConsolidadoMensal[]) => prev.filter(item => item.id !== id));
  };

  // Receitas modal logic
  const adicionarReceita = () => {
    setEntradasGlobais((prev: ConsolidadoMensal[]) => [...prev, {
      id: `renda-${Date.now()}`,
      ano_mes: periodo,
      tipo: 'Receitas',
      grupo: 'Renda',
      categoria: '',
      valor_orcado: 0,
      valor_real: null,
      icone: 'Banknote'
    }]);
  };

  const updateReceita = (id: string, campo: string, valor: string | number) => {
    setEntradasGlobais((prev: ConsolidadoMensal[]) => prev.map(item => 
      item.id === id ? { ...item, [campo]: valor } : item
    ));
  };

  const removerReceita = (id: string) => {
    setEntradasGlobais((prev: ConsolidadoMensal[]) => prev.filter(item => item.id !== id));
  };

  const moverDespesa = (id: string, direcao: 'up' | 'down') => {
    setEntradasGlobais((prev: ConsolidadoMensal[]) => {
      const itemIndex = prev.findIndex(item => item.id === id);
      if (itemIndex === -1) return prev;
      
      const item = prev[itemIndex];
      // Find the next or previous item of the SAME TIPO
      let targetIndex = -1;
      
      if (direcao === 'up') {
        for (let i = itemIndex - 1; i >= 0; i--) {
          if (prev[i].tipo === item.tipo) {
            targetIndex = i;
            break;
          }
        }
      } else {
        for (let i = itemIndex + 1; i < prev.length; i++) {
          if (prev[i].tipo === item.tipo) {
            targetIndex = i;
            break;
          }
        }
      }
      
      if (targetIndex === -1) return prev; // Cannot move in that direction
      
      const newItems = [...prev];
      // Swap items
      newItems[itemIndex] = newItems[targetIndex];
      newItems[targetIndex] = item;
      
      return newItems;
    });
  };

  const renderSection = (title: TipoTransacao, colorClass: string, bgIconClass: string, textIconClass: string) => {
    const items = entradas.filter((e: ConsolidadoMensal) => e.tipo === title);
    const isExpanded = expandedSections[title];
    
    return (
      <section className="space-y-4 pt-4">
        <div 
          className="flex items-center justify-between px-1 cursor-pointer select-none"
          onClick={() => toggleSection(title)}
        >
          <div className="flex items-center gap-2">
            <div className={`w-1.5 h-6 rounded-full ${colorClass}`}></div>
            <h3 className="text-[18px] font-semibold leading-[24px] text-on-surface">{title}</h3>
            {isExpanded ? <ChevronUp className="w-5 h-5 text-outline transition-transform duration-300" /> : <ChevronDown className="w-5 h-5 text-outline transition-transform duration-300" />}
          </div>
          <span className={`text-[14px] font-bold tracking-widest ${colorClass.replace('bg-', 'text-')}`}>
            {formatValue(getTotalDaSecao(title))}
          </span>
        </div>

        {isExpanded && (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <div className="grid gap-3">
              {items.map((item: ConsolidadoMensal, idx: number) => {
                const isFirst = idx === 0;
                const isLast = idx === items.length - 1;
                const Icon = iconsMap[item.icone] || Banknote;
                return (
                  <div key={item.id} className="bg-surface-container-lowest border border-outline-variant p-4 rounded-xl shadow-sm flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4 flex-1">
                        <button 
                          onClick={() => setEditingIconForId(item.id)}
                          className={`w-12 h-12 flex-shrink-0 rounded-xl flex items-center justify-center hover:opacity-80 active:scale-95 transition-all ${bgIconClass} ${textIconClass}`}
                        >
                          <Icon size={24} />
                        </button>
                        <div className="flex-1 flex flex-col min-w-0">
                          <input 
                            type="text"
                            value={item.categoria}
                            onChange={(e) => updateDespesa(item.id, 'categoria', e.target.value)}
                            placeholder="Nome da Despesa"
                            className="text-[16px] font-semibold w-full bg-transparent border-none p-0 focus:ring-0 text-on-surface truncate"
                          />
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                            <div className="flex items-center">
                              <span className="text-[14px] text-outline mr-1">R$</span>
                              <input 
                                type="number"
                                value={item.valor_orcado || ''}
                                onChange={(e) => updateDespesa(item.id, 'valor_orcado', Number(e.target.value))}
                                placeholder="Orçado"
                                className="text-[14px] text-outline bg-transparent border-none p-0 focus:ring-0 w-20"
                              />
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: getGrupoColor(item.grupo) }}></span>
                              <select 
                                value={item.grupo || 'Outros'}
                                onChange={(e) => updateDespesa(item.id, 'grupo', e.target.value)}
                                className="text-[10px] font-bold text-outline uppercase tracking-wider bg-transparent border-none p-0 cursor-pointer outline-none focus:ring-0"
                              >
                                {Object.keys(GRUPO_COLORS).map((g: string) => (
                                  <option key={g} value={g}>{g}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 ml-2">
                        <div className="flex flex-col gap-0.5">
                          <button 
                            onClick={() => moverDespesa(item.id, 'up')} 
                            disabled={isFirst}
                            className="p-1 text-on-surface-variant hover:bg-surface-container rounded-md transition-colors disabled:opacity-30"
                          >
                            <ArrowUp className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => moverDespesa(item.id, 'down')} 
                            disabled={isLast}
                            className="p-1 text-on-surface-variant hover:bg-surface-container rounded-md transition-colors disabled:opacity-30"
                          >
                            <ArrowDown className="w-4 h-4" />
                          </button>
                        </div>
                        <button onClick={() => removerDespesa(item.id)} className="p-2 text-error hover:bg-error-container rounded-lg transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="relative mt-2">
                      <span className={`absolute left-3 top-1/2 -translate-y-1/2 text-[16px] font-medium ${item.valor_real !== null && item.valor_real > item.valor_orcado ? 'text-error' : 'text-outline focus-within:text-primary'}`}>R$</span>
                      <input 
                        type="number"
                        step="0.01"
                        className={`w-full h-[54px] bg-surface-container-low border rounded-xl pl-10 pr-4 text-right text-[18px] font-semibold outline-none transition-all placeholder:font-normal ${
                          item.valor_real !== null 
                            ? (item.valor_real > item.valor_orcado 
                                ? 'border-error/50 text-error focus:border-error focus:ring-2 focus:ring-error/50' 
                                : 'border-primary/50 text-primary focus:border-primary focus:ring-2 focus:ring-primary/50')
                            : 'border-transparent text-on-surface focus:border-primary focus:ring-2 focus:ring-primary/50'
                        }`}
                        placeholder="Valor Real Gasto (0,00)"
                        value={item.valor_real === null ? '' : item.valor_real}
                        onChange={(e) => handleUpdateReal(item.id, e.target.value)}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Adds visual affordance to add new expenses to this specific group */}
            <button 
              onClick={() => adicionarDespesa(title)}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl border-2 border-dashed transition-colors text-[14px] font-bold tracking-wider uppercase
                ${title === 'Gastos Fixos' ? 'text-primary border-primary/30 hover:bg-primary-container/40' : 'text-tertiary border-tertiary/30 hover:bg-tertiary-container/30'}
              `}
            >
              <Plus className="w-5 h-5" />
              Adicionar Despesa
            </button>
          </div>
        )}
      </section>
    );
  };

  return (
    <>
      <header className="bg-surface flex items-center justify-between px-5 h-16 w-full max-w-screen-xl mx-auto sticky top-0 z-40 transition-colors">
        <button 
          onClick={() => setShowPeriodModal(true)} 
          className="flex items-center gap-2 hover:bg-surface-container-low p-2 rounded-lg transition-colors -ml-2"
        >
          <CalendarDays className="text-primary w-6 h-6" />
          <h1 className="text-[20px] font-semibold text-primary tracking-tight capitalize">
            {formatPeriodMenu(periodo)}
          </h1>
          <ChevronDown className="text-outline w-5 h-5 mx-1" />
        </button>

        <button 
          onClick={handleClonarRequest}
          className="flex items-center gap-1.5 text-primary p-2 hover:bg-primary-container/20 rounded-lg transition-colors font-medium text-[14px]"
        >
          <Zap className="w-5 h-5 fill-primary/20" />
          <span className="hidden sm:inline">Clonar Mês</span>
        </button>
      </header>

      <main className="max-w-screen-xl mx-auto px-5 space-y-4 pt-4 pb-48">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-5 shadow-sm flex items-center justify-between">
          <div>
             <p className="text-[12px] font-bold text-outline tracking-wider uppercase mb-1">Total Disponível</p>
             <p className={`text-[22px] font-semibold ${saldo >= 0 ? 'text-[#005ac1]' : 'text-error'}`}>{formatValue(saldo)}</p>
          </div>
          <div className="text-right">
             <p className="text-[12px] font-bold text-outline tracking-wider uppercase mb-1">Despesas</p>
             <p className="text-[16px] font-semibold text-error">{formatValue(totalGastos)}</p>
          </div>
        </div>

        {despesas.length === 0 && (
          <div className="py-12 flex flex-col items-center justify-center text-center opacity-70">
            <p className="text-outline text-[14px]">Nenhuma despesa para este mês.</p>
            <p className="text-outline text-[14px] mt-1">Utilize "Clonar Mês" no topo para começar.</p>
          </div>
        )}

        <div className="space-y-6">
          {renderSection('Gastos Fixos', 'bg-primary', 'bg-primary-fixed', 'text-on-primary-fixed')}
          {renderSection('Gastos Variáveis', 'bg-tertiary', 'bg-tertiary-fixed', 'text-on-tertiary-fixed')}
          {renderSection('Cartão de Crédito', 'bg-secondary', 'bg-secondary-fixed', 'text-on-secondary-fixed')}
        </div>
      </main>
      
      <div className="fixed bottom-[88px] left-0 w-full px-5 pointer-events-none z-40 bg-gradient-to-t from-surface via-surface/90 to-transparent pt-10 pb-4">
        <div className="max-w-screen-xl mx-auto pointer-events-auto">
          <button 
            onClick={handleSalvar}
            disabled={loading || entradas.length === 0}
            className="w-full bg-primary text-on-primary h-[60px] flex items-center justify-center rounded-2xl text-[18px] font-bold shadow-[0_8px_20px_rgba(0,61,155,0.25)] hover:brightness-110 active:scale-95 disabled:opacity-50 disabled:shadow-none disabled:pointer-events-none transition-all"
          >
            {loading ? 'A guardar...' : 'Guardar Fechamento'}
          </button>
        </div>
      </div>

      {showConfirmModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-on-surface/20 backdrop-blur-sm px-4">
          <div className="bg-surface-container-lowest p-6 rounded-xl shadow-xl w-full max-w-sm">
            <h3 className="text-[18px] font-semibold text-on-surface mb-2">Clonar Despesas Antigas</h3>
            <p className="text-[14px] text-on-surface-variant mb-6 leading-relaxed">
              Isto irá substituir as despesas atuais pelos valores base do mês anterior. Continuar?
            </p>
            <div className="flex justify-end gap-3">
              <button 
                onClick={() => setShowConfirmModal(false)} 
                className="px-4 py-2 rounded-lg text-[14px] font-semibold hover:bg-surface-container transition-colors text-on-surface"
              >
                Cancelar
              </button>
              <button 
                onClick={executarClonagem} 
                className="px-4 py-2 bg-primary text-on-primary rounded-lg text-[14px] font-semibold hover:brightness-110 active:scale-95 transition-all"
              >
                Clonar
              </button>
            </div>
          </div>
        </div>
      )}

      {showPeriodModal && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-on-surface/30 backdrop-blur-sm sm:px-4 animate-in fade-in duration-200">
          <div className="bg-surface-container-lowest sm:rounded-2xl rounded-t-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col transition-all">
            <div className="flex items-center justify-between p-5 border-b border-outline-variant">
              <h2 className="text-[20px] font-semibold text-on-surface">Período e Receitas</h2>
              <button onClick={() => setShowPeriodModal(false)} className="p-2 hover:bg-surface-container rounded-full text-on-surface-variant transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="p-5 overflow-y-auto space-y-8">
              <div>
                <label className="block text-[14px] font-bold tracking-wide uppercase text-on-surface mb-3">Mês Selecionado</label>
                <input 
                  type="month" 
                  value={periodo} 
                  onChange={(e) => setPeriodo(e.target.value)} 
                  className="w-full h-[52px] bg-surface-container-low border border-outline-variant rounded-xl px-4 text-[16px] outline-none focus:border-primary focus:ring-2 focus:ring-primary/30 transition-all font-medium text-on-surface"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <label className="block text-[14px] font-bold tracking-wide uppercase text-on-surface">Minhas Fontes de Renda</label>
                  <span className="text-[16px] font-bold text-secondary">{formatValue(totalReceitas)}</span>
                </div>
                
                <div className="space-y-3">
                  {receitas.length === 0 ? (
                    <div className="text-center py-6 bg-surface-container-low rounded-xl border border-dashed border-outline-variant">
                      <p className="text-[14px] text-outline">Nenhuma renda preenchida neste mês.</p>
                    </div>
                  ) : (
                    receitas.map((r: ConsolidadoMensal) => (
                      <div key={r.id} className="flex flex-col gap-2 p-4 border border-outline-variant rounded-xl bg-surface shadow-sm">
                        <div className="flex gap-2">
                          <input 
                            type="text" 
                            value={r.categoria} 
                            onChange={(e) => updateReceita(r.id, 'categoria', e.target.value)}
                            placeholder="Ex: Salário..."
                            className="flex-1 h-10 bg-transparent border-none p-0 text-[16px] font-semibold outline-none focus:ring-0 text-on-surface placeholder-on-surface-variant/50"
                          />
                          <button onClick={() => removerReceita(r.id)} className="p-2 text-error hover:bg-error-container rounded-lg transition-colors">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="flex items-center bg-surface-container-lowest border border-outline-variant rounded-lg px-3 focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
                          <span className="text-outline text-[16px] font-medium">R$</span>
                          <input 
                            type="number"
                            step="0.01"
                            value={r.valor_orcado || ''} 
                            onChange={(e) => {
                              updateReceita(r.id, 'valor_orcado', Number(e.target.value));
                              updateReceita(r.id, 'valor_real', Number(e.target.value));
                            }}
                            placeholder="0,00"
                            className="w-full h-12 bg-transparent border-none text-right text-[18px] font-semibold outline-none focus:ring-0 text-on-surface"
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <button 
                  onClick={adicionarReceita}
                  className="mt-4 w-full flex items-center justify-center gap-2 py-3.5 text-primary text-[14px] font-bold rounded-xl border-2 border-dashed border-primary/30 hover:bg-primary-container/40 transition-colors uppercase tracking-wider"
                >
                  <Plus className="w-5 h-5" />
                  Adicionar Renda
                </button>
              </div>
            </div>

            <div className="p-5 border-t border-outline-variant bg-surface">
              <button 
                onClick={() => setShowPeriodModal(false)}
                className="w-full bg-primary text-on-primary h-[52px] rounded-xl text-[16px] font-bold hover:brightness-110 active:scale-95 transition-all shadow-md"
              >
                Salvar e Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Selector de ícones */}
      {editingIconForId && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-on-surface/50 backdrop-blur-sm px-4" onClick={() => setEditingIconForId(null)}>
          <div className="bg-surface-container-lowest p-6 rounded-3xl shadow-2xl w-full max-w-sm max-h-[80vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
               <h3 className="text-[18px] font-bold text-on-surface">Escolher ícone</h3>
               <button onClick={() => setEditingIconForId(null)} className="p-2 bg-surface-container rounded-full text-on-surface-variant">
                 <X className="w-5 h-5" />
               </button>
            </div>
            <div className="overflow-y-auto grid grid-cols-4 gap-3 p-1">
              {ICONS_LIST.map((ic) => {
                const IconComponent = ic.icon;
                return (
                  <button 
                    key={ic.name} 
                    onClick={() => {
                      updateDespesa(editingIconForId, 'icone', ic.name);
                      setEditingIconForId(null);
                    }}
                    className="aspect-square bg-surface-container-low hover:bg-primary-container hover:text-on-primary-container text-on-surface rounded-2xl flex items-center justify-center transition-colors shadow-sm active:scale-95"
                  >
                    <IconComponent size={28} strokeWidth={1.5} />
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
