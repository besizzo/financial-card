import { useQuery } from "@tanstack/react-query";
import { fetchApi } from "./client";
import type {
  User,
  RatingsSummary,
  FactorGradesNowResponse,
  FactorGrades3mResponse,
  FactorGrades6mResponse,
  NormalizedFactorGrades,
  QuantRanking,
  FactorName,
} from "../types/api";

export const queryKeys = {
  user: ["user"] as const,
  ratingsSummary: ["ratings-summary"] as const,
  factorGrades: ["factor-grades"] as const,
  quantRanking: ["quant-ranking"] as const,
};

export function useUser() {
  return useQuery({
    queryKey: queryKeys.user,
    queryFn: () => fetchApi<User>("/user"),
  });
}

export function useRatingsSummary(enabled = true) {
  return useQuery({
    queryKey: queryKeys.ratingsSummary,
    queryFn: () => fetchApi<RatingsSummary>("/ratings-summary"),
    enabled,
  });
}

// fetches all 3 endpoints and normalizes
export function useFactorGrades(enabled = true) {
  return useQuery({
    enabled,
    queryKey: queryKeys.factorGrades,
    queryFn: async (): Promise<NormalizedFactorGrades> => {
      const [nowData, threeMonthData, sixMonthData] = await Promise.all([
        fetchApi<FactorGradesNowResponse>("/factor-grades/now"),
        fetchApi<FactorGrades3mResponse>("/factor-grades/3m"),
        fetchApi<FactorGrades6mResponse>("/factor-grades/6m"),
      ]);

      // Convert 6m array format to object for easier lookup
      const sixMonthMap = Object.fromEntries(sixMonthData.data) as Record<
        FactorName,
        FactorGrades6mResponse["data"][0][1]
      >;

      // Normalize into unified format
      const factors: FactorName[] = [
        "Valuation",
        "Growth",
        "Profitability",
        "Momentum",
        "Revisions",
      ];

      const normalized = {} as NormalizedFactorGrades;

      for (const factor of factors) {
        normalized[factor] = {
          now: nowData[factor].current,
          threeMonths: threeMonthData[factor],
          sixMonths: sixMonthMap[factor],
        };
      }

      return normalized;
    },
  });
}

export function useQuantRanking(enabled = true) {
  return useQuery({
    queryKey: queryKeys.quantRanking,
    queryFn: () => fetchApi<QuantRanking>("/quant-ranking"),
    enabled,
  });
}
