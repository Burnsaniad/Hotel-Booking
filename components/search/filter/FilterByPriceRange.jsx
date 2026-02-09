
export default function FilterByPriceRange() {
  return (
    <div>
        <h3 className="text-xl font-semibold mb-3 text-gray-700">Price Range</h3>
        <form className="flex flex-col gap-3">
          <label htmlFor="range1" className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
            <input type="checkbox" name="range1" id="range1" className="w-4 h-4 accent-blue-500" /> $ 13 - $ 30
          </label>

          <label htmlFor="range2" className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
            <input type="checkbox" name="range2" id="range2" className="w-4 h-4 accent-blue-500" /> $ 30 - $ 60
          </label>

          <label htmlFor="range3" className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
            <input type="checkbox" name="range3" id="range3" className="w-4 h-4 accent-blue-500" /> $ 60 - $ 97
          </label>

          <label htmlFor="range4" className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
            <input type="checkbox" name="range4" id="range4" className="w-4 h-4 accent-blue-500" /> $ 97 - $ 152
          </label>

          <label htmlFor="range5" className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
            <input type="checkbox" name="range5" id="range5" className="w-4 h-4 accent-blue-500" /> $ 152 - $ 182
          </label>

          <label htmlFor="range6" className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
            <input type="checkbox" name="range6" id="range6" className="w-4 h-4 accent-blue-500" /> $ 182+
          </label>
        </form>
      </div>
  )
}
