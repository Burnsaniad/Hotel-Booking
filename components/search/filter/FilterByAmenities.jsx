export default function FilterByAmenities() {
  return (
    <div>
        <h3 className="text-xl font-semibold mb-3 text-gray-700">Amenities</h3>
        <form className="flex flex-col gap-3">
          <label
            htmlFor="wifi"
            className="flex items-center gap-2 cursor-pointer hover:text-green-500"
          >
            <input
              type="checkbox"
              name="wifi"
              id="wifi"
              className="w-4 h-4 accent-green-500"
            />{" "}
            Wi-fi
          </label>

          <label
            htmlFor="swimmingPool"
            className="flex items-center gap-2 cursor-pointer hover:text-green-500"
          >
            <input
              type="checkbox"
              name="swimmingPool"
              id="swimmingPool"
              className="w-4 h-4 accent-green-500"
            />{" "}
            Swimming Pool
          </label>
        </form>
      </div>
  )
}
