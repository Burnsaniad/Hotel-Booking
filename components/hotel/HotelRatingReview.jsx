import { getRatingsForAHotel, getReviewsForAHotel } from "@/database/queries";
import Link from "next/link";

const HotelRatingReview = async ({ id }) => {
  const ratings = await getRatingsForAHotel(id);
  const reviews = await getReviewsForAHotel(id);

  let avgRating = 0;

  if (ratings.length > 0) {
    const total = ratings.reduce((sum, r) => sum + r.rating, 0);
    avgRating = (total / ratings.length).toFixed(1);
  }

  const getRatingDescription = (avg) => {
    if (avg === 0) return "No Ratings";
    if (avg <= 2) return "Poor";
    if (avg <= 3) return "Average";
    if (avg <= 4) return "Good";
    return "Excellent";
  };

  return (
    <div className="flex items-center gap-3 text-sm">

      {/* Rating Badge */}
      <div className="px-2 py-1 rounded-md bg-indigo-600 text-white font-semibold">
        {avgRating}
      </div>

      <span className="font-medium text-gray-700">
        {getRatingDescription(avgRating)}
      </span>

      <span className="text-gray-400">•</span>

      {reviews?.length === 0 ? (
        <Link href="#" className="text-indigo-600 underline">
          Be first to review
        </Link>
      ) : (
        <Link
          href={`/hotel/${id}/reviews`}
          className="text-indigo-600 underline"
        >
          {reviews.length} reviews
        </Link>
      )}
    </div>
  );
};

export default HotelRatingReview;
