export interface User {
  premium: boolean;
}

export interface RatingData {
  rating: "Buy" | "Hold" | "Sell";
  score: number;
}

export interface RatingsSummary {
  SA_Analysts: RatingData;
  Wall_Street: RatingData;
  Quant: RatingData;
}

// Factor grades - raw API responses (3 different shapes)
export type Grade =
  | "A+"
  | "A"
  | "A-"
  | "B+"
  | "B"
  | "B-"
  | "C+"
  | "C"
  | "C-"
  | "D+"
  | "D"
  | "D-"
  | "F";

export type FactorName = "Valuation" | "Growth" | "Profitability" | "Momentum" | "Revisions";

// GET /factor-grades/now -> { [factor]: { current: grade } }
export type FactorGradesNowResponse = Record<FactorName, { current: Grade }>;

// GET /factor-grades/3m -> { [factor]: grade }
export type FactorGrades3mResponse = Record<FactorName, Grade>;

// GET /factor-grades/6m -> { data: [[factor, grade], ...] }
export interface FactorGrades6mResponse {
  data: [FactorName, Grade][];
}

// Normalized factor grades (unified format)
export interface FactorGradeData {
  now: Grade;
  threeMonths: Grade;
  sixMonths: Grade;
}

export type NormalizedFactorGrades = Record<FactorName, FactorGradeData>;

export interface RankingData {
  rank: number;
  total: number;
}

export interface QuantRanking {
  sector: string;
  industry: string;
  rankings: {
    overall: RankingData;
    sector: RankingData;
    industry_specific: RankingData;
  };
}
