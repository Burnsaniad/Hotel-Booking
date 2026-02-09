import Search from "@/components/search/Search";
import Filter from "@/components/search/filter/Filter";
import HotelList from "@/components/hotel/HotelList";

const refinedCategory = (starCategory) => {
  const decodedCategory = decodeURI(starCategory);

  if (decodedCategory == 'undefined') {
    return '';
  }

  return decodedCategory;
}

const HotelListPage = ({
  searchParams: { destination, checkin, checkout, starCategory },
}) => {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[url('/hero-bg.jpg')] bg-cover bg-center pt-[100px] pb-[80px]">
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative container flex justify-center py-12">
          <div className="w-full max-w-4xl bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6">
            <Search
              fromList={true}
              destination={destination}
              checkin={checkin}
              checkout={checkout}
            />
          </div>
        </div>
      </section>

      {/* Filter + Results */}
      <section className="py-12 bg-gray-50">
        <div className="container grid grid-cols-12 gap-8 px-4">
          {/* Filter */}
          <div className="col-span-12 lg:col-span-3 sticky top-28 h-fit">
            <div className="bg-white rounded-2xl shadow p-5">
              <Filter />
            </div>
          </div>

          {/* Hotels */}
          <HotelList
            destination={destination}
            checkin={checkin}
            checkout={checkout}
            category={refinedCategory(starCategory)}
          />
        </div>
      </section>
    </>
  );
};

export default HotelListPage;
