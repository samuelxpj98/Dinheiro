import React, { useState, useEffect } from 'react';
import { initialData } from './mockData';
import { LayoutGrid, Wallet, Calendar, User, Zap } from 'lucide-react';
import TabTransacoes from './components/TabTransacoes';
import TabDashboard from './components/TabDashboard';

export default function App() {
  const [entradasGlobais, setEntradasGlobais] = useState(() => {
    const saved = localStorage.getItem('financas_app_data');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialData;
      }
    }
    return initialData;
  });

  useEffect(() => {
    localStorage.setItem('financas_app_data', JSON.stringify(entradasGlobais));
  }, [entradasGlobais]);

  const [activeTab, setActiveTab] = useState<'dashboard' | 'fecho' | 'planejamento' | 'perfil'>('fecho');
  const [periodo, setPeriodo] = useState('2026-05');
  const [loading, setLoading] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  const handleSalvar = () => {
    setLoading(true);
    setTimeout(() => {
      setToastMsg('Fechamento do mês salvo!');
      setLoading(false);
      setTimeout(() => setToastMsg(""), 3000);
    }, 800);
  };

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutGrid },
    { id: 'fecho', label: 'Transações', icon: Wallet },
    { id: 'planejamento', label: 'Planejamento', icon: Calendar },
    { id: 'perfil', label: 'Perfil', icon: User },
  ];

  return (
    <div className="min-h-screen bg-surface font-body-md text-on-surface">
      {toastMsg && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] bg-secondary text-on-secondary px-6 py-3 rounded-full font-medium text-[14px] shadow-lg transition-opacity duration-300 whitespace-nowrap">
          {toastMsg}
        </div>
      )}

      {activeTab === 'dashboard' && <TabDashboard periodo={periodo} entradasGlobais={entradasGlobais} />}
      {activeTab === 'fecho' && (
        <TabTransacoes 
          periodo={periodo} 
          setPeriodo={setPeriodo} 
          entradasGlobais={entradasGlobais}
          setEntradasGlobais={setEntradasGlobais}
          setToastMsg={setToastMsg}
          loading={loading}
          handleSalvar={handleSalvar}
        />
      )}
      {activeTab === 'planejamento' && (
        <div className="min-h-screen flex items-center justify-center text-outline">
          Funcionalidade de Planejamento em breve.
        </div>
      )}
      {activeTab === 'perfil' && (
        <div className="min-h-screen flex items-center justify-center text-outline">
          Funcionalidade de Perfil em breve.
        </div>
      )}

      {/* Bottom Navigation */}
      <footer className="fixed bottom-0 left-0 w-full bg-surface-container-lowest px-5 pb-safe pt-2 shadow-[0_-8px_24px_rgba(0,0,0,0.05)] z-50 transition-colors border-t border-outline-variant">
        <nav className="flex justify-around items-center pt-2 pb-6 max-w-screen-xl mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button 
                key={item.id}
                onClick={() => setActiveTab(item.id as any)}
                className={`flex flex-col items-center gap-1.5 transition-all p-2 rounded-xl
                  ${isActive ? 'text-primary' : 'text-outline hover:text-on-surface hover:bg-surface-container-low'}
                `}
              >
                <div className={`flex items-center justify-center rounded-full px-5 py-1.5 transition-colors
                  ${isActive ? 'bg-primary-container text-on-primary-container' : 'bg-transparent'}
                `}>
                  <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} strokeWidth={isActive ? 2 : 1.5} />
                </div>
                <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-on-surface' : ''}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>
      </footer>
    </div>
  );
}
