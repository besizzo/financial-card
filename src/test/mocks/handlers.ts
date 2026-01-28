import { http, HttpResponse } from "msw";

const BASE_URL = "https://seekingalpha.free.beeceptor.com";

export const handlers = [
  http.get(`${BASE_URL}/user`, () => {
    return HttpResponse.json({ premium: true });
  }),

  http.get(`${BASE_URL}/ratings-summary`, () => {
    return HttpResponse.json({
      SA_Analysts: { rating: "Buy", score: 4.5 },
      Wall_Street: { rating: "Hold", score: 3.2 },
      Quant: { rating: "Strong Buy", score: 4.8 },
    });
  }),

  http.get(`${BASE_URL}/factor-grades/now`, () => {
    return HttpResponse.json({
      Valuation: { current: "A" },
      Growth: { current: "B+" },
      Profitability: { current: "A-" },
      Momentum: { current: "C" },
      Revisions: { current: "B" },
    });
  }),

  http.get(`${BASE_URL}/factor-grades/3m`, () => {
    return HttpResponse.json({
      Valuation: "A-",
      Growth: "B",
      Profitability: "A",
      Momentum: "C+",
      Revisions: "B-",
    });
  }),

  http.get(`${BASE_URL}/factor-grades/6m`, () => {
    return HttpResponse.json({
      data: [
        ["Valuation", "B+"],
        ["Growth", "B-"],
        ["Profitability", "A"],
        ["Momentum", "C"],
        ["Revisions", "B"],
      ],
    });
  }),

  http.get(`${BASE_URL}/quant-ranking`, () => {
    return HttpResponse.json({
      sector: "Technology",
      industry: "Software - Infrastructure",
      rankings: {
        overall: { rank: 156, total: 4567 },
        sector: { rank: 23, total: 589 },
        industry_specific: { rank: 5, total: 87 },
      },
    });
  }),
];
