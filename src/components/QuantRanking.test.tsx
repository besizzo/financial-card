import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { QuantRanking } from "./QuantRanking";
import type { QuantRanking as QuantRankingType } from "../types/api";

const mockData: QuantRankingType = {
  sector: "Technology",
  industry: "Software - Infrastructure",
  rankings: {
    overall: { rank: 156, total: 4567 },
    sector: { rank: 23, total: 589 },
    industry_specific: { rank: 5, total: 87 },
  },
};

describe("QuantRanking", () => {
  it("renders nothing when data is undefined", () => {
    const { container } = render(<QuantRanking data={undefined} />);
    expect(container.innerHTML).toBe("");
  });

  it("renders ranking data correctly", () => {
    render(<QuantRanking data={mockData} />);

    expect(screen.getByText("Quant Ranking")).toBeInTheDocument();
    expect(screen.getByText("Technology")).toBeInTheDocument();
    expect(screen.getByText("Software - Infrastructure")).toBeInTheDocument();

    expect(screen.getByText("Ranked Overall")).toBeInTheDocument();
    expect(screen.getByText("Ranked in Sector")).toBeInTheDocument();
    expect(screen.getByText("Ranked in Industry")).toBeInTheDocument();
  });

  it("displays sector and industry as plain text", () => {
    render(<QuantRanking data={mockData} />);

    const sector = screen.getByText("Technology");
    const industry = screen.getByText("Software - Infrastructure");

    expect(sector.tagName).toBe("SPAN");
    expect(industry.tagName).toBe("SPAN");
  });

});
