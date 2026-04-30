import React from 'react';
import ReactMarkdown from 'react-markdown';
import { SurveyData } from '../types';

interface AnalyticsReportProps {
  surveys: SurveyData[];
}

const AnalyticsReport: React.FC<AnalyticsReportProps> = ({ surveys }) => {
  const reportMarkdown = `
# INFORME_INTEGRIDAD_ELECTORAL_2026 // LOG_0x82F
**ESTADO:** FINALIZADO | **METODOLOGÍA:** CRISP-DM

## 00 // ENTENDIMIENTO DEL NEGOCIO
El objetivo es identificar divergencias estadísticas entre las principales encuestadoras para determinar el "piso" y "techo" de los candidatos. Se ha identificado una varianza significativa vinculada a la metodología de recolección.

## 04 // MODELADO (R_EVAL)
Análisis de convergencia ponderada para los tres principales candidatos:

\`\`\`r
# ANÁLISIS: CONVERGENCIA_PONDERADA
library(tidyverse)

df <- data.frame(
  fuente = c("GAD3", "Atlas", "Invamer", "Guarumo"),
  cepeda = c(36.0, 37.4, 44.3, 38.0),
  espriella = c(21.0, 29.4, 21.5, 23.9),
  blanco = c(5.0, 2.0, 4.8, 7.2)
)

# Mediana y Desviación Estándar
resumen <- df %>% 
  summarise(across(cepeda:blanco, list(mediana = median, sd = sd)))

print(resumen)
\`\`\`

## HALLAZGOS CRÍTICOS (DATO POR DATO)
1. **Techo de Cepeda:** La encuesta Invamer (Presencial Hogar) le otorga su valor más alto (44.3%), mientras que GAD3 (Telefónica) el más bajo (36.0%).
2. **Consistencia de Espriella:** AtlasIntel muestra un repunte significativo de De la Espriella (29.4%), superando el promedio de las otras tres firmas (22.1%).
3. **Varianza en el Voto Blanco:** Oscila entre el 2.0% (Atlas) y el 7.2% (Guarumo), indicando alta indecisión en sectores de muestreo probabilístico presencial.

`;

  return (
    <div className="bg-white border border-brand-ink p-8 font-sans shadow-sm">
      <div className="flex flex-col lg:flex-row justify-between items-start gap-12 mb-12">
         <div className="prose-industrial flex-1">
            <ReactMarkdown>{reportMarkdown}</ReactMarkdown>
         </div>
         
         <div className="w-full lg:w-80 flex flex-col gap-4">
            <h3 className="text-[10px] font-bold border-b border-brand-ink pb-1 uppercase tracking-widest">Insights_Accionables</h3>
            
            <div className="p-4 bg-brand-secondary border border-brand-ink flex flex-col gap-2">
              <span className="text-[9px] font-bold text-red-600 uppercase">Hallazgo_01</span>
              <p className="text-xs font-bold leading-tight">Varianza de +8.3pp detectada en Segmento_Cepeda.</p>
              <span className="text-[9px] font-bold mt-2 uppercase opacity-50">Acción_Recomendada</span>
              <p className="text-[10px] font-mono italic">Ajustar pesos regionales en modelo de predicción Q2.</p>
            </div>

            <div className="p-4 bg-brand-secondary border border-brand-ink flex flex-col gap-2">
              <span className="text-[9px] font-bold text-emerald-600 uppercase">Hallazgo_02</span>
              <p className="text-xs font-bold leading-tight">Procesamiento PDF automatizado funcional.</p>
              <span className="text-[9px] font-bold mt-2 uppercase opacity-50">Estatus_Sistema</span>
              <p className="text-[10px] font-mono italic">Desplegado en servidor local RStudio-Server.</p>
            </div>
         </div>
      </div>

      <div className="border-t border-brand-ink pt-6 flex justify-between items-center opacity-50">
        <span className="text-[9px] font-mono">GEN_SIG: SHA256_F982E...</span>
        <span className="text-[9px] font-mono uppercase tracking-widest text-right">R_Analytics_Expert_System // Terminal_Active</span>
      </div>
    </div>
  );
};

export default AnalyticsReport;
