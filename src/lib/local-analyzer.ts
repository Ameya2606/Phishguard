import { analyzeMessage } from './message-analyzer';
import { analyzeURL } from './url-analyzer';

export type AnalysisClassification = 'Legitimate' | 'Suspicious' | 'Phishing';

export interface AnalysisResult {
  classification: AnalysisClassification;
  riskScore: number;
  summary: string;
  explanation: string;
  indicators: string[];
}

export type AnalysisType = 'url' | 'message';

export async function analyzeContentLocally(content: string, type: AnalysisType): Promise<AnalysisResult> {
  const result = await (type === 'url' ? analyzeURL(content) : analyzeMessage(content));
  const { classification, riskScore, summary, explanation, indicators } = result;
  return { classification, riskScore, summary, explanation, indicators };
}
