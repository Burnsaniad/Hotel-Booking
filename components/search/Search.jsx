'use client';
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useState } from "react";
const Search = ({ fromList, destination, checkin, checkout }) => {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [searchTerm, setSearchTerm] = useState({
    destination: destination || "Puglia",
    checkin: checkin || "",
    checkout: checkout || "",
  });

  const [allowSearch, setAllowSearch] = useState(true);

  const handleInputs = (e) => {
    const { name, value } = e.target;
    const state = { ...searchTerm, [name]: value };

    if (
      new Date(state.checkin).getTime() > new Date(state.checkout).getTime()
    ) {
      setAllowSearch(false);
    } else {
      setAllowSearch(true);
    }
    setSearchTerm(state);
  };

  function doSearch() {
    const params = new URLSearchParams(searchParams);

    params.set("destination", searchTerm?.destination || "all");
    if (searchTerm?.checkin && searchTerm?.checkout) {
      params.set("checkin", searchTerm?.checkin);
      params.set("checkout", searchTerm?.checkout);
    }

    if (pathname.includes("hotels")) {
      replace(`${pathname}?${params.toString()}`);
    } else {
      replace(`${pathname}hotels?${params.toString()}`);
    }
  }

  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-4 gap-4 rounded-2xl ${
        fromList && "shadow-none"
      }`}
    >
      {/* Destination */}
      <div className="flex flex-col">
        <label className="text-xs text-gray-200 mb-1">Destination</label>
        <select
          className="bg-white border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          name="destination"
          defaultValue={searchTerm.destination}
          onChange={handleInputs}
        >
          <option value="Puglia">Puglia</option>
          <option value="Catania">Catania</option>
          <option value="Palermo">Palermo</option>
          <option value="Frejus">Frejus </option>
          <option value="Paris">Paris</option>
        </select>
      </div>

      {/* Check In */}
      <div className="flex flex-col">
        <label className="text-xs text-gray-200 mb-1">Check In</label>
        <input
          type="date"
          name="checkin"
          value={searchTerm.checkin}
          onChange={handleInputs}
          className="bg-white border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Check Out */}
      <div className="flex flex-col">
        <label className="text-xs text-gray-200 mb-1">Check Out</label>
        <input
          type="date"
          name="checkout"
          value={searchTerm.checkout}
          onChange={handleInputs}
          className="bg-white border rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Button */}
      <div className="flex items-end">
        <button
          disabled={!allowSearch}
          className={`w-full h-[52px] rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold hover:opacity-90 transition ${!allowSearch ? "cursor-not-allowed opacity-50 bg-gray-400 hover:bg-gray-500" : ""}`}
          onClick={doSearch}
        >
          🔍 {fromList ? "Modify Search" : "Search"}
        </button>
      </div>
    </div>
  );
};

export default Search;
