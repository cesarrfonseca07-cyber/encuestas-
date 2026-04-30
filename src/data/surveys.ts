import { SurveyData } from '../types';

export const surveys: SurveyData[] = [
  {
    id: 'gad3',
    name: 'GAD3 Colombia',
    date: 'Abril 2026',
    sampleSize: 1500,
    marginOfError: 2.61,
    methodology: 'CATI (Encuesta Telefónica)',
    source: 'RCN Televisión',
    color: '#1E3A8A',
    results: [
      { candidate: 'Iván Cepeda', percentage: 36 },
      { candidate: 'Abelardo de la Espriella', percentage: 21 },
      { candidate: 'Paloma Valencia', percentage: 13 },
      { candidate: 'Claudia López', percentage: 3 },
      { candidate: 'Sergio Fajardo', percentage: 2 },
      { candidate: 'Voto Blanco', percentage: 5 },
      { candidate: 'NS/NC', percentage: 11 },
    ]
  },
  {
    id: 'atlas',
    name: 'AtlasIntel / Semana',
    date: 'Abril 2026',
    sampleSize: 4037,
    marginOfError: 2,
    methodology: 'RDR (Random Digital Recruitment)',
    source: 'Semana',
    color: '#DC2626',
    results: [
      { candidate: 'Iván Cepeda', percentage: 37.4 },
      { candidate: 'Abelardo de la Espriella', percentage: 29.4 },
      { candidate: 'Paloma Valencia', percentage: 20.9 },
      { candidate: 'Sergio Fajardo', percentage: 4.1 },
      { candidate: 'Claudia López', percentage: 1.9 },
      { candidate: 'Voto Blanco', percentage: 2.0 },
      { candidate: 'NS/NC', percentage: 1.2 },
    ]
  },
  {
    id: 'invamer',
    name: 'Invamer',
    date: 'Abril 2026',
    sampleSize: 3800,
    marginOfError: 1.89,
    methodology: 'Presencial (Hogar)',
    source: 'Noticias Caracol / Blu Radio',
    color: '#0D9488',
    results: [
      { candidate: 'Iván Cepeda', percentage: 44.3 },
      { candidate: 'Abelardo de la Espriella', percentage: 21.5 },
      { candidate: 'Paloma Valencia', percentage: 19.8 },
      { candidate: 'Claudia López', percentage: 3.6 },
      { candidate: 'Sergio Fajardo', percentage: 2.5 },
      { candidate: 'Voto Blanco', percentage: 4.8 },
    ]
  },
  {
    id: 'guarumo',
    name: 'Guarumo / EcoAnalítica',
    date: 'Abril 2026',
    sampleSize: 4680,
    marginOfError: 2,
    methodology: 'Presencial (Muestreo Probabilístico)',
    source: 'Guarumo & EcoAnalítica',
    color: '#16A34A',
    results: [
      { candidate: 'Iván Cepeda', percentage: 38.0 },
      { candidate: 'Abelardo de la Espriella', percentage: 23.9 },
      { candidate: 'Paloma Valencia', percentage: 22.8 },
      { candidate: 'Sergio Fajardo', percentage: 2.5 },
      { candidate: 'Claudia López', percentage: 2.4 },
      { candidate: 'Voto Blanco', percentage: 7.2 },
    ]
  }
];
