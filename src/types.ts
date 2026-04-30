export interface CandidateResult {
  candidate: string;
  percentage: number;
}

export interface SurveyData {
  id: string;
  name: string;
  date: string;
  sampleSize: number;
  results: CandidateResult[];
  marginOfError: number;
  methodology: string;
  source: string;
  color: string;
}

export interface ComparisonData {
  candidate: string;
  [key: string]: string | number;
}
