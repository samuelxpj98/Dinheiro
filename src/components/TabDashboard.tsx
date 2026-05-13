import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ConsolidadoMensal } from '../types';
import { getGrupoColor } from '../constants';

export default function TabDashboard({
  periodo,
  entradasGlobais
}: any) {
  const formatPeriodMenu = (p: string) => {
    if (!p) return '';
    const [year, month] = p.split('-');
    const date = new Date(Number(year), Number(month) - 1, 1);
    return `${new Intl.DateTimeFormat('pt-BR', { month: 'long' }).format(date)} ${year}`;
  };

  const entradas = entradasGlobais.filter((e: ConsolidadoMensal) => e.ano_mes === periodo);
  const receitas = entradas.filter((e: ConsolidadoMensal) => e.tipo === 'Receitas');
  const despesas = entradas.filter((e: ConsolidadoMensal) => e.tipo !== 'Receitas');
  
  const totalReceitas = receitas.reduce((acc: number, curr: ConsolidadoMensal) => acc + (curr.valor_real !== null ? curr.valor_real : (curr.valor_orcado || 0)), 0);
  const totalGastos = despesas.reduce((acc: number, curr: ConsolidadoMensal) => {
    return acc + (curr.valor_real !== null ? curr.valor_real : (curr.valor_orcado || 0));
  }, 0);
  const saldo = totalReceitas - totalGastos;

  const fixos = despesas.filter((e: ConsolidadoMensal) => e.tipo === 'Gastos Fixos');
  const vars = despesas.filter((e: ConsolidadoMensal) => e.tipo === 'Gastos Variáveis');
  
  const totFixos = fixos.reduce((acc: number, curr: ConsolidadoMensal) => acc + (curr.valor_real || curr.valor_orcado), 0);
  const totVars = vars.reduce((acc: number, curr: ConsolidadoMensal) => acc + (curr.valor_real || curr.valor_orcado), 0);
  
  const fixosOrcados = fixos.reduce((acc: number, curr: ConsolidadoMensal) => acc + curr.valor_orcado, 0);
  const varsOrcados = vars.reduce((acc: number, curr: ConsolidadoMensal) => acc + curr.valor_orcado, 0);

  const pctFixos = fixosOrcados > 0 ? Math.min(100, Math.round((totFixos / fixosOrcados) * 100)) : 0;
  const pctVars = varsOrcados > 0 ? Math.min(100, Math.round((totVars / varsOrcados) * 100)) : 0;

  const formatValue = (val: number) => `R$ ${val.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  // Group by "grupo" for PieChart
  const dataPieRaw = despesas.reduce((acc: Record<string, number>, curr: ConsolidadoMensal) => {
    const val = curr.valor_real !== null ? curr.valor_real : curr.valor_orcado;
    const key = curr.grupo || 'Outros';
    if (val > 0) {
      acc[key] = (acc[key] || 0) + val;
    }
    return acc;
  }, {} as Record<string, number>);

  const dataPie = Object.entries(dataPieRaw)
    .map(([name, value]) => ({ name, value: Number(value) }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="min-h-screen pb-40">
      <header className="bg-surface flex items-center justify-center px-5 py-8 w-full max-w-screen-xl mx-auto sticky top-0 z-40 transition-all">
        <h1 className="text-[28px] font-black tracking-widest uppercase text-center" style={{ color: saldo >= 0 ? '#005ac1' : '#ba1a1a' }}>
          {formatPeriodMenu(periodo)}
        </h1>
      </header>

      <main className="max-w-screen-xl mx-auto px-5 space-y-6 pt-2">
        {/* Resumo */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-surface-container-lowest to-surface p-6 rounded-3xl border border-outline-variant/50 flex flex-col gap-2 shadow-sm">
             <div className="flex items-center gap-2 text-secondary font-bold text-[13px] uppercase tracking-wider">
                Receitas
             </div>
             <div className="text-[32px] font-bold text-secondary">{formatValue(totalReceitas)}</div>
             <p className="text-[14px] text-on-surface-variant/80 font-medium mt-1">Valor disponível no mês</p>
          </div>
          
          <div className="bg-gradient-to-br from-error-container/30 to-surface p-6 rounded-3xl border border-error/10 flex flex-col gap-2 shadow-sm">
             <div className="flex items-center gap-2 text-error font-bold text-[13px] uppercase tracking-wider">
                Despesas
             </div>
             <div className="text-[32px] font-bold text-error">{formatValue(totalGastos)}</div>
             <p className="text-[14px] text-on-surface-variant/80 font-medium mt-1">{totalGastos > 0 ? `${Math.round((totalGastos/totalReceitas)*100)}% das receitas` : 'Sem gastos ainda'}</p>
          </div>
          
          <div className={`bg-gradient-to-br ${saldo >= 0 ? 'from-[#005ac1] to-[#004e8a] text-on-primary' : 'from-error to-[#93000a] text-white'} p-6 rounded-3xl flex flex-col gap-2 shadow-[0_8px_20px_rgba(0,0,0,0.15)] transition-colors`}>
             <div className="flex items-center gap-2 font-bold text-[13px] uppercase tracking-wider opacity-90">
                Saldo Final
             </div>
             <div className="text-[32px] font-bold drop-shadow-sm">{formatValue(saldo)}</div>
             <p className="text-[14px] opacity-90 font-medium mt-1">{saldo >= 0 ? 'Disponível para guardar' : 'Orçamento no vermelho'}</p>
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-surface-container-lowest/80 backdrop-blur-sm p-8 rounded-3xl border border-outline-variant shadow-sm space-y-8">
            <h2 className="text-[20px] font-bold">Desempenho do Orçamento</h2>
            
            <div className="space-y-6">
              <div className="space-y-3">
                 <div className="flex justify-between text-[15px]">
                    <span className="font-bold text-on-surface flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-primary" /> Gastos Fixos</span>
                    <span className="text-on-surface font-medium">{formatValue(totFixos)} <span className="text-outline text-[13px]">/ {formatValue(fixosOrcados)}</span></span>
                 </div>
                 <div className="h-4 w-full bg-surface-container-high rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-gradient-to-r from-primary to-[#5085eb] transition-all duration-500 rounded-full" style={{ width: `${pctFixos}%`}}></div>
                 </div>
                 <div className="text-right text-[12px] font-bold text-outline tracking-wider">{pctFixos}% UTILIZADO</div>
              </div>
              
              <div className="space-y-3">
                 <div className="flex justify-between text-[15px]">
                    <span className="font-bold text-on-surface flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-secondary" /> Gastos Variáveis</span>
                    <span className="text-on-surface font-medium">{formatValue(totVars)} <span className="text-outline text-[13px]">/ {formatValue(varsOrcados)}</span></span>
                 </div>
                 <div className="h-4 w-full bg-surface-container-high rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-gradient-to-r from-secondary to-[#5ddbbe] transition-all duration-500 rounded-full" style={{ width: `${pctVars}%`}}></div>
                 </div>
                 <div className="text-right text-[12px] font-bold text-outline tracking-wider">{pctVars}% UTILIZADO</div>
              </div>
            </div>
          </div>

          <div className="bg-surface-container-lowest/80 backdrop-blur-sm p-8 rounded-3xl border border-outline-variant shadow-sm flex flex-col">
            <h2 className="text-[20px] font-bold mb-6">Distribuição de Gastos</h2>
            
            <div className="flex flex-col items-center gap-8 flex-1 w-full relative">
              {dataPie.length > 0 ? (
                <>
                  <div className="w-48 h-48 relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={dataPie}
                          outerRadius={90}
                          dataKey="value"
                          stroke="#fff"
                          strokeWidth={2}
                        >
                          {dataPie.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={getGrupoColor(entry.name, index)} />
                          ))}
                        </Pie>
                        <Tooltip 
                          formatter={(value: any) => formatValue(Number(value))} 
                          contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <ul className="w-full grid grid-cols-2 gap-x-4 gap-y-3 mt-4">
                    {dataPie.map((item, index) => (
                      <li key={index} className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: getGrupoColor(item.name, index) }}></div>
                          <span className="truncate text-on-surface font-semibold text-[13px]">{item.name}</span>
                        </div>
                        <span className="font-medium text-outline text-[13px] pl-5">{formatValue(item.value)}</span>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <div className="flex-1 w-full flex items-center justify-center text-center text-outline text-[15px] font-medium">
                   Nenhuma despesa para exibir.
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
