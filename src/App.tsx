import { TrendingUp, BarChart3, Database, Shield, Layout, FileSearch, PieChart, Activity } from 'lucide-react';
import { surveys } from './data/surveys';
import SurveyCard from './components/SurveyCard';
import ComparisonTable from './components/ComparisonTable';
import AnalyticsReport from './components/AnalyticsReport';
import ChatAgent from './components/ChatAgent';

export default function App() {
  return (
    <div className="flex h-screen bg-brand-bg md:border-[12px] border-brand-ink overflow-hidden flex-col md:flex-row">
      {/* Chat Agent */}
      <ChatAgent />
      {/* Heavy Industrial Sidebar */}
      <aside className="w-56 border-r border-brand-ink flex flex-col bg-brand-bg shrink-0">
        <div className="p-4 border-b border-brand-ink min-h-20 bg-brand-ink text-brand-bg">
          <div className="text-[10px] font-mono opacity-60 uppercase">FLUJO CRISP-DM</div>
          <div className="text-lg font-bold tracking-tighter">R-ANALYTICS Pro</div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          <div className="border-b border-brand-ink p-4 flex flex-col gap-1 bg-brand-ink text-brand-bg">
            <span className="text-[10px] font-mono opacity-60">01</span>
            <span className="font-bold text-xs uppercase flex items-center gap-2">
              <Database size={12} /> Dashboard
            </span>
          </div>
          
          <div className="border-b border-brand-ink p-4 flex flex-col gap-1 transition-opacity cursor-pointer">
            <span className="text-[10px] font-mono">02</span>
            <span className="font-bold text-xs uppercase flex items-center gap-2">
              <FileSearch size={12} /> Datos (PDF)
            </span>
          </div>
          
          <div className="border-b border-brand-ink p-4 flex flex-col gap-1 transition-opacity cursor-pointer">
            <span className="text-[10px] font-mono">03</span>
            <span className="font-bold text-xs uppercase flex items-center gap-2">
              <Activity size={12} /> Preparación
            </span>
          </div>
          
          <div className="border-b border-brand-ink p-4 flex flex-col gap-1 transition-opacity cursor-pointer">
            <span className="text-[10px] font-mono">04</span>
            <span className="font-bold text-xs uppercase flex items-center gap-2">
              <PieChart size={12} /> Modelado
            </span>
          </div>
        </div>

        <div className="p-4 text-[10px] font-mono border-t border-brand-ink bg-brand-secondary/50">
          SESSION: 0x82F<br/>
          R VERSION: 4.2.1<br/>
          LOC: COLOMBIA_2026
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col overflow-hidden bg-white">
        {/* Header */}
        <header className="h-20 border-b border-brand-ink flex items-center px-6 justify-between shrink-0">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Analítica Estructural</span>
            <h1 className="text-xl font-black tracking-tight">COLOMBIA 2026: CONSOLIDADO DE ENCUESTAS (v2.4)</h1>
          </div>
          
          <div className="hidden md:flex gap-8 text-right">
            <div className="flex flex-col">
              <span className="data-label">LOTES_PROC</span>
              <span className="text-xl font-bold font-mono">04</span>
            </div>
            <div className="flex flex-col">
              <span className="data-label">DATOS_TOTAL</span>
              <span className="text-xl font-bold font-mono">14,017</span>
            </div>
            <div className="flex flex-col">
              <span className="data-label">ESTADO_PREC</span>
              <span className="text-xl font-bold font-mono text-emerald-600">99.8%</span>
            </div>
          </div>
        </header>

        {/* Scrollable Viewport */}
        <div className="flex-1 overflow-y-auto bg-brand-bg p-0 md:p-6 space-y-6">
          {/* Survey Grid: Now more dense */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 border border-brand-ink bg-brand-ink">
            {surveys.map((survey) => (
              <SurveyCard key={survey.id} survey={survey} />
            ))}
          </div>

          <ComparisonTable />

          <div className="mt-12 bg-brand-ink text-brand-bg p-8">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="text-blue-400" />
              <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] font-mono">ESTADÍSTICA_MODELADO / R_SCRIPT_OUTPUT</h2>
            </div>
            <AnalyticsReport surveys={surveys} />
          </div>
          
          <footer className="py-12 border-t border-brand-ink mt-12 bg-white flex flex-col md:flex-row justify-between items-center px-8 gap-4">
             <div className="flex items-center gap-2 grayscale">
               <BarChart3 size={16} />
               <span className="font-mono text-[9px] font-bold uppercase tracking-widest italic">Inteligencia Data Lab System</span>
            </div>
            <p className="text-brand-ink text-[12px] font-mono uppercase tracking-tighter font-bold">
              &copy; 2026 INTERNAL_USE_ONLY
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}
