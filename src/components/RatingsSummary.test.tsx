import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { RatingsSummary } from "./RatingsSummary";
import type { RatingsSummary as RatingsSummaryType } from "../types/api";

const mockData: RatingsSummaryType = {
  SA_Analysts: { rating: "Buy", score: 4.5 },
  Wall_Street: { rating: "Hold", score: 3.2 },
  Quant: { rating: "Buy", score: 4.8 },
};

describe("RatingsSummary", () => {
  it("renders nothing when data is undefined", () => {
    const { container } = render(<RatingsSummary data={undefined} />);
    expect(container.innerHTML).toBe("");
  });

  it("renders ratings data correctly", () => {
    render(<RatingsSummary data={mockData} />);

    expect(screen.getByText("Ratings Summary")).toBeInTheDocument();
    expect(screen.getByText("SA Authors")).toBeInTheDocument();
    expect(screen.getByText("Wall Street")).toBeInTheDocument();
    expect(screen.getByText("Quant")).toBeInTheDocument();

    expect(screen.getAllByText("Buy")).toHaveLength(2);
    expect(screen.getByText("Hold")).toBeInTheDocument();

    expect(screen.getByText("(4.50)")).toBeInTheDocument();
    expect(screen.getByText("(3.20)")).toBeInTheDocument();
    expect(screen.getByText("(4.80)")).toBeInTheDocument();
  });

  it("applies correct colors to ratings", () => {
    render(<RatingsSummary data={mockData} />);

    screen.getAllByText("Buy").forEach((el) => {
      expect(el).toHaveClass("text-gray-600");
    });
    expect(screen.getByText("Hold")).toHaveClass("text-gray-600");
  });
});
