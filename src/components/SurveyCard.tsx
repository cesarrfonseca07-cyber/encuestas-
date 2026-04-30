import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { SurveyData } from '../types';

interface SurveyCardProps {
  survey: SurveyData;
}

const SurveyCard: React.FC<SurveyCardProps> = ({ survey }) => {
  return (
    <div id={`survey-${survey.id}`} className="bg-white border-r last:border-r-0 border-brand-ink p-4 flex flex-col h-full hover:bg-brand-secondary transition-colors duration-200">
      <div className="flex flex-col gap-2 mb-4 shrink-0">
        <span className="text-[9px] font-mono opacity-50 uppercase tracking-widest">{survey.id} // 0x{Math.floor(Math.random() * 999)}</span>
        <h3 className="font-sans font-black text-sm uppercase tracking-tighter leading-none">{survey.name}</h3>
      </div>

      <div className="flex-1 min-h-[140px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={survey.results.slice(0, 3)} layout="vertical" margin={{ left: -30, right: 30 }}>
            <XAxis type="number" hide domain={[0, 50]} />
            <YAxis 
              dataKey="candidate" 
              type="category" 
              hide
            />
            <Tooltip 
              cursor={{ fill: '#00000008' }}
              contentStyle={{ background: '#141414', border: 'none', color: '#E4E3E0', fontSize: '10px', fontFamily: 'monospace' }}
            />
            <Bar dataKey="percentage" radius={0} barSize={16}>
              {survey.results.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 0 ? survey.color : '#141414'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="border-t border-brand-ink pt-3 flex flex-col gap-2 shrink-0">
        <div className="flex justify-between items-end">
          <span className="data-label">Liderazgo</span>
          <span className="data-value font-bold text-lg" style={{ color: survey.color }}>
            {survey.results[0].percentage}%
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="data-label">Muestra_N</span>
          <span className="data-value">{survey.sampleSize.toLocaleString()}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="data-label">MoE_Stat</span>
          <span className="data-value">±{survey.marginOfError}%</span>
        </div>
      </div>
    </div>
  );
};

export default SurveyCard;
