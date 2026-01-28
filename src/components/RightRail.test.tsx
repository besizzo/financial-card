import { render, screen, waitFor } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { http, HttpResponse } from "msw";
import { describe, it, expect } from "vitest";
import { server } from "../test/mocks/server";
import { RightRail } from "./RightRail";

const BASE_URL = "https://seekingalpha.free.beeceptor.com";

function createTestQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });
}

function renderWithClient(ui: React.ReactElement) {
  const queryClient = createTestQueryClient();
  return render(<QueryClientProvider client={queryClient}>{ui}</QueryClientProvider>);
}

describe("RightRail", () => {
  it("shows nothing while /user is loading", () => {
    // delay user response so we catch the initial state
    server.use(
      http.get(`${BASE_URL}/user`, async () => {
        await new Promise((r) => setTimeout(r, 500));
        return HttpResponse.json({ premium: true });
      })
    );
    const { container } = renderWithClient(<RightRail />);
    expect(container.innerHTML).toBe("");
  });

  it("shows skeletons after /user resolves but before card data loads", async () => {
    server.use(
      http.get(`${BASE_URL}/quant-ranking`, async () => {
        await new Promise((r) => setTimeout(r, 500));
        return HttpResponse.json({
          sector: "Tech",
          industry: "Software",
          rankings: {
            overall: { rank: 1, total: 10 },
            sector: { rank: 1, total: 5 },
            industry_specific: { rank: 1, total: 3 },
          },
        });
      })
    );

    renderWithClient(<RightRail premiumOverride={false} />);

    // skeletons should appear (premiumOverride bypasses /user wait)
    const skeletons = document.querySelectorAll(".animate-pulse");
    expect(skeletons.length).toBeGreaterThan(0);
  });

  it("shows all cards for premium users (no override)", async () => {
    renderWithClient(<RightRail />);

    expect(await screen.findByText("Ratings Summary")).toBeInTheDocument();
    expect(await screen.findByText("Factor Grades")).toBeInTheDocument();
    expect(await screen.findByText("Quant Ranking")).toBeInTheDocument();
  });

  it("shows only QuantRanking for non-premium users (no override)", async () => {
    server.use(
      http.get(`${BASE_URL}/user`, () => {
        return HttpResponse.json({ premium: false });
      })
    );

    renderWithClient(<RightRail />);

    await waitFor(() => {
      expect(screen.getByText("Quant Ranking")).toBeInTheDocument();
    });

    expect(screen.queryByText("Ratings Summary")).not.toBeInTheDocument();
    expect(screen.queryByText("Factor Grades")).not.toBeInTheDocument();
  });

  it("respects premiumOverride=true regardless of API response", async () => {
    server.use(
      http.get(`${BASE_URL}/user`, () => {
        return HttpResponse.json({ premium: false });
      })
    );

    renderWithClient(<RightRail premiumOverride={true} />);

    expect(await screen.findByText("Ratings Summary")).toBeInTheDocument();
    expect(await screen.findByText("Factor Grades")).toBeInTheDocument();
    expect(await screen.findByText("Quant Ranking")).toBeInTheDocument();
  });

  it("respects premiumOverride=false regardless of API response", async () => {
    renderWithClient(<RightRail premiumOverride={false} />);

    await waitFor(() => {
      expect(screen.getByText("Quant Ranking")).toBeInTheDocument();
    });

    expect(screen.queryByText("Ratings Summary")).not.toBeInTheDocument();
    expect(screen.queryByText("Factor Grades")).not.toBeInTheDocument();
  });

  it("shows error card when a single endpoint fails", async () => {
    server.use(
      http.get(`${BASE_URL}/quant-ranking`, () => {
        return new HttpResponse(null, { status: 500 });
      })
    );

    renderWithClient(<RightRail premiumOverride={true} />);

    expect(await screen.findByText("Ratings Summary")).toBeInTheDocument();
    expect(await screen.findByText("Factor Grades")).toBeInTheDocument();

    const errorMessages = await screen.findAllByText("failed to load");
    expect(errorMessages).toHaveLength(1);
  });

  it("falls back to non-premium when /user fails", async () => {
    server.use(
      http.get(`${BASE_URL}/user`, () => {
        return new HttpResponse(null, { status: 500 });
      })
    );

    renderWithClient(<RightRail />);

    expect(await screen.findByText("Quant Ranking")).toBeInTheDocument();
    expect(screen.queryByText("Ratings Summary")).not.toBeInTheDocument();
    expect(screen.queryByText("Factor Grades")).not.toBeInTheDocument();
  });

  it("shows error cards when all endpoints fail", async () => {
    server.use(
      http.get(`${BASE_URL}/user`, () => new HttpResponse(null, { status: 500 })),
      http.get(`${BASE_URL}/quant-ranking`, () => new HttpResponse(null, { status: 500 }))
    );

    renderWithClient(<RightRail />);

    const errorMessages = await screen.findAllByText("failed to load");
    expect(errorMessages).toHaveLength(1); // only quant ranking (non-premium fallback)
  });
});
