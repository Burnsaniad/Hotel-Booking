
export default function SortHotel() {
  return (
    <div>
        <h3 className="text-xl font-semibold mb-3 text-gray-700">Sort By</h3>
        <form className="flex flex-col gap-3">
          <label htmlFor="highToLow" className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
            <input type="checkbox" name="highToLow" id="highToLow" className="w-4 h-4 accent-blue-500" />
            Price High to Low
          </label>

          <label htmlFor="lowToHigh" className="flex items-center gap-2 cursor-pointer hover:text-blue-600">
            <input type="checkbox" name="lowToHigh" id="lowToHigh" className="w-4 h-4 accent-blue-500" />
            Price Low to High
          </label>
        </form>
      </div>
  )
}
