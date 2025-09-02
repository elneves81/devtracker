export interface ContractAnalysis {
  id: string;
  fileName: string;
  contractType: string;
  analyzedAt: string;
  summary: string;
  keyTerms: string[];
  risks: RiskAssessment[];
  clauses: Clause[];
  riskScore: number;
}

export interface RiskAssessment {
  category: string;
  description: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  recommendation: string;
}

export interface Clause {
  type: string;
  content: string;
  present: boolean;
  analysis: string;
}
