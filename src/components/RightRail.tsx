import { useUser, useRatingsSummary, useFactorGrades, useQuantRanking } from "../api/queries";
import { RatingsSkeleton, FactorGradesSkeleton, QuantRankingSkeleton } from "./Skeleton";
import { RatingsSummary } from "./RatingsSummary";
import { FactorGrades } from "./FactorGrades";
import { QuantRanking } from "./QuantRanking";

interface RightRailProps {
  premiumOverride?: boolean | null;
}

export function RightRail({ premiumOverride = null }: RightRailProps) {
  const { data: user, isLoading: userLoading } = useUser();

  const userReady = premiumOverride !== null || !userLoading;
  const isPremium = premiumOverride !== null ? premiumOverride : (user?.premium ?? false);

  // only fetch card data after we know premium status
  // to show only needed skeletons (to avoid flickering)
  const ratings = useRatingsSummary(userReady && isPremium);
  const factors = useFactorGrades(userReady && isPremium);
  const quant = useQuantRanking(userReady);

  // show nothing while /user is loading
  if (!userReady) return null;

  // all needed queries must be settled before showing real cards
  // to avoid flickering
  const allSettled = isPremium
    ? !ratings.isLoading && !factors.isLoading && !quant.isLoading
    : !quant.isLoading;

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
          <RatingsSummary data={ratings.data} />

          <FactorGrades data={factors.data} />
        </>
      )}
      <QuantRanking data={quant.data} />
    </div>
  );
}
