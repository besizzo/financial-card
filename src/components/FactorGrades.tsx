import type { Grade, FactorName, NormalizedFactorGrades } from "../types/api";
import { Card } from "./Card";

function getGradeColor(grade: Grade): string {
  const letter = grade.charAt(0);
  switch (letter) {
    case "A":
      return "text-green-600";
    case "B":
      return "text-lime-600";
    case "C":
      return "text-yellow-600";
    case "D":
      return "text-orange-600";
    case "F":
      return "text-red-600";
    default:
      return "text-gray-600";
  }
}

function GradeBadge({ grade }: { grade: Grade }) {
  return (
    <span
      className={`inline-flex items-center justify-center w-8 h-6 rounded text-sm font-semibold ${getGradeColor(grade)}`}
    >
      {grade}
    </span>
  );
}

const FACTORS: FactorName[] = ["Valuation", "Growth", "Profitability", "Momentum", "Revisions"];

interface Props {
  data: NormalizedFactorGrades | undefined;
}

export function FactorGrades({ data }: Props) {
  if (!data) return null;

  return (
    <Card title="Factor Grades">
      <table className="w-full table-fixed">
        <thead>
          <tr className="text-gray-500 text-sm">
            <th className="text-left font-normal pb-2 w-2/5">Factor</th>
            <th className="text-center font-normal pb-2 w-1/5">Now</th>
            <th className="text-center font-normal pb-2 w-1/5">3M Ago</th>
            <th className="text-center font-normal pb-2 w-1/5">6M Ago</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {FACTORS.map((factor) => (
            <tr key={factor}>
              <td className="py-2 text-[#4a7dbe]">{factor}</td>
              <td className="py-2 text-center">
                <GradeBadge grade={data[factor].now} />
              </td>
              <td className="py-2 text-center">
                <GradeBadge grade={data[factor].threeMonths} />
              </td>
              <td className="py-2 text-center">
                <GradeBadge grade={data[factor].sixMonths} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
