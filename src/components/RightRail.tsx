import { useUser, useRatingsSummary, useFactorGrades, useQuantRanking } from "../api/queries";
import { RatingsSkeleton, FactorGradesSkeleton, QuantRankingSkeleton } from "./Skeleton";
import { RatingsSummary } from "./RatingsSummary";
import { FactorGrades } from "./FactorGrades";
import { QuantRanking } from "./QuantRanking";
import { ErrorCard } from "./ErrorCard";

interface RightRailProps {
  premiumOverride?: boolean | null;
}

export function RightRail({ premiumOverride = null }: RightRailProps) {
  const { data: user, isLoading: userLoading } = useUser();

  const userReady = premiumOverride !== null || !userLoading;
  // if /user fails, fall back to non-premium
  const isPremium = premiumOverride !== null ? premiumOverride : (user?.premium ?? false);

  // only fetch card data after we know premium status
  // to show only needed skeletons (to avoid flickering)
  const ratings = useRatingsSummary(userReady && isPremium);
  const factors = useFactorGrades(userReady && isPremium);
  const quant = useQuantRanking(userReady);

  // show nothing while /user is loading
  if (!userReady) return null;

  // query is settled once it stops loading or errors out
  const isSettled = (q: { isLoading: boolean; isError: boolean }) => !q.isLoading || q.isError;

  const allSettled = isPremium
    ? [ratings, factors, quant].every(isSettled)
    : isSettled(quant);

  if (!allSettled) {
    return (
      <div>
        {isPremium && (
          <>
            <RatingsSkeleton />
            <FactorGradesSkeleton />
          </>
        )}
        <QuantRankingSkeleton />
      </div>
    );
  }

  return (
    <div>
      {isPremium && (
        <>
          {ratings.isError ? <ErrorCard title="Ratings Summary" minHeight="178px" /> : <RatingsSummary data={ratings.data} />}

          {factors.isError ? <ErrorCard title="Factor Grades" minHeight="309px" /> : <FactorGrades data={factors.data} />}
        </>
      )}
      {quant.isError ? <ErrorCard title="Quant Ranking" minHeight="336px" /> : <QuantRanking data={quant.data} />}
    </div>
  );
}
