import SortHotel from "@/components/sort/SortHotel";
import FilterByPriceRange from "./FilterByPriceRange";
import FilterByStarCategory from "./FilterByStarCategory";
import FilterByAmenities from "./FilterByAmenities";

const Filter = () => {
  return (
    <div className="col-span-3 p-6 bg-white shadow-lg rounded-2xl space-y-6">
      {/* Sort By */}
      <SortHotel />

      {/* Price Range */}
      <FilterByPriceRange />

      {/* Star Category */}
      <FilterByStarCategory />

      {/* Amenities */}
      <FilterByAmenities />
    </div>
  );
};

export default Filter;
