
export interface FitAnalysisResult {
  recommended_size: string;
  fit_score: number;
  fit_type: string;
  tight_areas: string[];
  loose_areas: string[];
  body_shape: string;
  posture: string;
  confidence_level: string;
  return_risk: string;
  measurement_confidence: string;
  reasoning_summary: string;
}

export enum AppMode {
  HOME = 'HOME',
  PRODUCT = 'PRODUCT',
  ABOUT = 'ABOUT',
  CONTACT = 'CONTACT',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  ADMIN = 'ADMIN',
  PROFILE = 'PROFILE'
}

export interface Transaction {
  id: string;
  type: 'TOPUP' | 'TRY_ON' | 'ANALYZE';
  amount: number;
  date: string;
  status: 'SUCCESS' | 'FAILED';
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
  balance: number;
  transactions: Transaction[];
}
