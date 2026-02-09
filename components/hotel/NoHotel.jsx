import Link from "next/link";

export default function NoHotel() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-20 text-center space-y-4">

      {/* Icon */}
      <div className="w-20 h-20 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-4xl">
        🏨
      </div>

      {/* Text */}
      <h3 className="text-xl font-bold text-gray-800">
        No hotels found
      </h3>

      <p className="text-sm text-gray-500 max-w-md">
        We couldn’t find any hotels matching your search.  
        Try adjusting your filters or changing the destination.
      </p>

      {/* CTA */}
      <Link
        href="/"
        className="mt-4 px-6 py-2 rounded-xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 transition"
      >
        Start New Search
      </Link>
    </div>
  );
}
