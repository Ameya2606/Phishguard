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

/**
 * Detect if content is a URL or a message
 * More sophisticated detection than before
 */
const isUrl = (content: string): boolean => {
  // Clean up the content
  const trimmed = content.trim();
  
  // Check for obvious URL patterns
  if (/^https?:\/\//i.test(trimmed)) {
    return true;
  }
  
  // Check for domain-like structure
  if (/^[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,}(:[0-9]{1,5})?(\/.*)?$/i.test(trimmed)) {
    return true;
  }
  
  // Try to parse as URL
  try {
    // Add http:// if no protocol
    const testUrl = trimmed.startsWith('http') ? trimmed : `http://${trimmed}`;
    const parsed = new URL(testUrl);
    
    // Must have a valid hostname with at least one dot
    if (parsed.hostname.includes('.') && !trimmed.includes(' ')) {
      // Check if it looks more like a sentence than a URL
      const words = trimmed.split(/\s+/);
      if (words.length > 5) {
        // Too many words, probably a message
        return false;
      }
      return true;
    }
  } catch (_) {
    return false;
  }
  
  return false;
};

export async function analyzeContentLocally(content: string): Promise<AnalysisResult> {
  const result = await (isUrl(content) ? analyzeURL(content) : analyzeMessage(content));
  const { classification, riskScore, summary, explanation, indicators } = result;
  return { classification, riskScore, summary, explanation, indicators };
}
