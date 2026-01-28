import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { FactorGrades } from "./FactorGrades";
import type { NormalizedFactorGrades } from "../types/api";

const mockData: NormalizedFactorGrades = {
  Valuation: { now: "A", threeMonths: "A-", sixMonths: "B+" },
  Growth: { now: "B+", threeMonths: "B", sixMonths: "B-" },
  Profitability: { now: "A-", threeMonths: "A", sixMonths: "A" },
  Momentum: { now: "C", threeMonths: "C+", sixMonths: "C" },
  Revisions: { now: "B", threeMonths: "B-", sixMonths: "B" },
};

describe("FactorGrades", () => {
  it("renders nothing when data is undefined", () => {
    const { container } = render(<FactorGrades data={undefined} />);
    expect(container.innerHTML).toBe("");
  });

  it("renders factor grades table correctly", () => {
    render(<FactorGrades data={mockData} />);

    expect(screen.getByText("Factor Grades")).toBeInTheDocument();

    expect(screen.getByText("Factor")).toBeInTheDocument();
    expect(screen.getByText("Now")).toBeInTheDocument();
    expect(screen.getByText("3M Ago")).toBeInTheDocument();
    expect(screen.getByText("6M Ago")).toBeInTheDocument();

    expect(screen.getByText("Valuation")).toBeInTheDocument();
    expect(screen.getByText("Growth")).toBeInTheDocument();
    expect(screen.getByText("Profitability")).toBeInTheDocument();
    expect(screen.getByText("Momentum")).toBeInTheDocument();
    expect(screen.getByText("Revisions")).toBeInTheDocument();
  });

  it("renders grades with correct colors", () => {
    render(<FactorGrades data={mockData} />);

    const aGrades = screen.getAllByText("A");
    expect(aGrades.length).toBeGreaterThan(0);
    aGrades.forEach((grade) => {
      expect(grade).toHaveClass("text-green-600");
    });

    const bPlusGrades = screen.getAllByText("B+");
    expect(bPlusGrades.length).toBeGreaterThan(0);
    bPlusGrades.forEach((grade) => {
      expect(grade).toHaveClass("text-lime-600");
    });

    const cGrades = screen.getAllByText("C");
    expect(cGrades.length).toBeGreaterThan(0);
    cGrades.forEach((grade) => {
      expect(grade).toHaveClass("text-yellow-600");
    });
  });
});
