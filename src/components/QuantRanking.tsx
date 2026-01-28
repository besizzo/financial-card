import type { QuantRanking as QuantRankingType, RankingData } from "../types/api";
import { Card } from "./Card";

function RankingRow({ label, data }: { label: string; data: RankingData }) {
  return (
    <div className="flex justify-between items-center py-2">
      <span className="text-gray-600">{label}</span>
      <span>
        <span className="font-bold text-[#4a7dbe]">{data.rank}</span>
        <span className="text-[#4a7dbe]"> out of </span>
        <span className="font-bold text-[#4a7dbe]">{data.total}</span>
      </span>
    </div>
  );
}

interface Props {
  data: QuantRankingType | undefined;
}

export function QuantRanking({ data }: Props) {
  if (!data) return null;

  return (
    <Card title="Quant Ranking">
      <div className="divide-y divide-gray-200">
        <div className="flex justify-between gap-4 py-2">
          <span className="text-gray-600 shrink-0">Sector</span>
          <span className="text-[#4a7dbe] text-right">{data.sector}</span>
        </div>
        <div className="flex justify-between gap-4 py-2">
          <span className="text-gray-600 shrink-0">Industry</span>
          <span className="text-[#4a7dbe] text-right">{data.industry}</span>
        </div>
        <RankingRow label="Ranked Overall" data={data.rankings.overall} />
        <RankingRow label="Ranked in Sector" data={data.rankings.sector} />
        <RankingRow label="Ranked in Industry" data={data.rankings.industry_specific} />
      </div>
      <a href="#" className="text-[#4a7dbe] hover:underline mt-3 inline-block">
        Quant Ratings Beat The Market »
      </a>
    </Card>
  );
}
