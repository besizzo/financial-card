import type { RatingsSummary as RatingsSummaryType } from "../types/api";
import { Card } from "./Card";

interface Props {
  data: RatingsSummaryType | undefined;
}

export function RatingsSummary({ data }: Props) {
  if (!data) return null;

  const rows = [
    { label: "SA Authors", data: data.SA_Analysts },
    { label: "Wall Street", data: data.Wall_Street },
    { label: "Quant", data: data.Quant },
  ];

  return (
    <Card title="Ratings Summary">
      <div className="divide-y divide-gray-200">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex justify-between items-center py-2 first:pt-0 last:pb-0"
          >
            <span className="text-[#4a7dbe]">{row.label}</span>
            <div className="flex items-center gap-2">
              <span className="text-gray-600 font-semibold">{row.data.rating}</span>
              <span className="text-gray-500 text-sm">({row.data.score.toFixed(2)})</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
