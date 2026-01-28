export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse bg-gray-300 rounded ${className}`} aria-hidden="true" />;
}

function CardShell({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <div className={`bg-[#f5f5f5] rounded-lg p-4 mb-4 ${className}`}>{children}</div>;
}

export function RatingsSkeleton() {
  return (
    <CardShell className="h-[178px]">
      <Skeleton className="h-5 w-40 mb-3" />
      <div className="divide-y divide-gray-200">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-10 flex justify-between items-center py-2 first:pt-0 last:pb-0">
            <Skeleton className="h-4 w-24" />
            <div className="flex items-center gap-2">
              <Skeleton className="h-4 w-14" />
              <Skeleton className="h-3 w-12" />
            </div>
          </div>
        ))}
      </div>
    </CardShell>
  );
}

export function FactorGradesSkeleton() {
  return (
    <CardShell className="h-[309px]">
      <Skeleton className="h-5 w-32 mb-3" />
      <table className="w-full table-fixed">
        <thead>
          <tr className="h-8">
            <th className="pb-2 w-2/5">
              <Skeleton className="h-4 w-24" />
            </th>
            <th className="pb-2 w-1/5">
              <Skeleton className="h-5 w-10 mx-auto rounded" />
            </th>
            <th className="pb-2 w-1/5">
              <Skeleton className="h-5 w-10 mx-auto rounded" />
            </th>
            <th className="pb-2 w-1/5">
              <Skeleton className="h-5 w-10 mx-auto rounded" />
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {[0, 1, 2, 3, 4].map((i) => (
            <tr key={i} className="h-11">
              <td className="py-2 w-2/5">
                <Skeleton className="h-4 w-24" />
              </td>
              <td className="py-2 w-1/5">
                <Skeleton className="h-5 w-10 mx-auto rounded" />
              </td>
              <td className="py-2 w-1/5">
                <Skeleton className="h-5 w-10 mx-auto rounded" />
              </td>
              <td className="py-2 w-1/5">
                <Skeleton className="h-5 w-10 mx-auto rounded" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </CardShell>
  );
}

export function QuantRankingSkeleton() {
  return (
    <CardShell className="h-[336px]">
      <Skeleton className="h-5 w-36 mb-3" />
      <div className="divide-y divide-gray-200">
        <div className="h-10 flex justify-between gap-4 py-2">
          <Skeleton className="h-4 w-16 shrink-0" />
          <Skeleton className="h-4 w-44" />
        </div>
        <div className="h-17 flex justify-between gap-4 py-2 items-start">
          <Skeleton className="h-4 w-18 shrink-0" />
          <Skeleton className="h-10 w-44" />
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-10 flex justify-between items-center py-2">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-4 w-28" />
          </div>
        ))}
      </div>
      <Skeleton className="h-4 w-56 mt-6" />
    </CardShell>
  );
}
