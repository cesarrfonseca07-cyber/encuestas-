import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { surveys } from '../data/surveys';
import { ComparisonData } from '../types';

const ComparisonTable: React.FC = () => {
  const candidates = ['Iván Cepeda', 'Abelardo de la Espriella', 'Paloma Valencia', 'Voto Blanco'];
  
  const comparisonData: ComparisonData[] = candidates.map(candidate => {
    const data: ComparisonData = { candidate };
    surveys.forEach(survey => {
      const result = survey.results.find(r => r.candidate === candidate);
      data[survey.id] = result ? result.percentage : 0;
    });
    return data;
  });

  return (
    <div className="flex flex-col border border-brand-ink bg-white">
      <div className="bg-brand-secondary border-b border-brand-ink px-4 py-2 flex justify-between items-center">
        <h2 className="text-[10px] font-black uppercase tracking-[0.2em]">Tabla_F_Comparativa // Voto_Directo</h2>
        <span className="text-[8px] font-mono opacity-50 uppercase">Session_Log: 4_Nodes_Active</span>
      </div>

      <div className="overflow-x-auto overflow-y-hidden">
        <div className="min-w-[800px]">
          {/* Header Row */}
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_0.8fr] border-b border-brand-ink">
            <div className="col-header border-r border-brand-ink">Candidato_ID</div>
            {surveys.map(s => (
              <div key={s.id} className="col-header border-r border-brand-ink">{s.id.toUpperCase()}</div>
            ))}
            <div className="col-header">DIF_BATCH</div>
          </div>

          {/* Data Rows */}
          {comparisonData.map((row, i) => {
            const vals = surveys.map(s => row[s.id] as number);
            const max = Math.max(...vals);
            const min = Math.min(...vals);
            const diff = max - min;
            
            return (
              <div key={i} className="grid grid-cols-[1.5fr_1fr_1fr_1fr_1fr_0.8fr] border-b border-brand-ink hover:bg-brand-ink hover:text-brand-bg group cursor-default transition-colors">
                <div className="p-3 font-sans font-bold text-xs uppercase border-r border-brand-ink flex items-center group-hover:border-brand-bg/20">
                  {row.candidate}
                </div>
                {surveys.map(s => (
                  <div key={s.id} className="p-3 font-mono text-xs border-r border-brand-ink flex items-center justify-center group-hover:border-brand-bg/20 leading-none tracking-tighter">
                    {row[s.id]}%
                  </div>
                ))}
                <div className="p-3 font-mono text-xs flex items-center justify-center font-bold text-red-600 group-hover:text-red-400">
                  +{diff.toFixed(1)}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0 border-t border-brand-ink h-[300px]">
        {/* Simplified Convergence Chart */}
        <div className="lg:col-span-2 p-6 border-r border-brand-ink">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="2 2" stroke="#14141411" vertical={false} />
              <XAxis dataKey="candidate" hide />
              <YAxis fontSize={8} axisLine={false} tickLine={false} />
              <Tooltip 
                contentStyle={{ background: '#141414', border: 'none', borderRadius: 0, fontSize: '10px' }}
                itemStyle={{ color: '#E4E3E0' }}
              />
              {surveys.map((s) => (
                <Bar key={s.id} dataKey={s.id} fill="#14141433" radius={0} />
              ))}
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        {/* KPI Panel */}
        <div className="p-6 bg-brand-secondary flex flex-col gap-6">
           <div className="flex flex-col gap-1">
             <span className="text-[10px] font-bold border-b border-brand-ink pb-1 uppercase">Insights_Relativos</span>
             <p className="text-[11px] leading-tight opacity-70 mt-2 font-serif italic">
               La divergencia máxima de +8.3pp se localiza en el segmento Cepeda-Invamer vs Cepeda-GAD3.
             </p>
           </div>
           
           <div className="mt-auto space-y-4">
              <div className="p-2 border border-brand-ink bg-white flex flex-col gap-1">
                <span className="text-[8px] font-bold text-red-600 uppercase tracking-widest">Alerta_Varianza</span>
                <span className="text-xs font-bold leading-none">Sector Regional_Pacífico</span>
              </div>
              <div className="p-2 border border-brand-ink bg-white flex flex-col gap-1">
                <span className="text-[8px] font-bold text-emerald-600 uppercase tracking-widest">Estado_Optimo</span>
                <span className="text-xs font-bold leading-none">Lote de Datos_Consolidados</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ComparisonTable;
