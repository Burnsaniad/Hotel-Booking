"use client";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
export default function FilterByStarCategory() {
  const [query, setQuery] = useState([]);
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const params = new URLSearchParams(searchParams);

  const handleChange = (e) => {
    e.preventDefault();
    const { name, checked } = e.target;
    if (checked) {
      setQuery((prev) => [...prev, name]);
    } else {
      setQuery((prev) => prev.filter((item) => item !== name));
    }
  };

  useEffect(() => {
    const starCategory = params.get("starCategory");
    if (starCategory) {
      const decodedCategory = decodeURIComponent(starCategory);
      const queryInCategory = decodedCategory.split("|");
      setQuery(queryInCategory);
    } else {
      setQuery([]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (query.length > 0) {
      params.set("starCategory", query.join("|"));
    } else {
      params.delete("starCategory");
    }
    replace(`${pathname}?${params.toString()}`);
  }, [params, pathname, query, replace]);

  return (
    <div>
      <h3 className="text-xl font-semibold mb-3 text-gray-700">
        Star Category
      </h3>
      <form className="flex flex-col gap-3">
        <label
          htmlFor="fiveStar"
          className="flex items-center gap-2 cursor-pointer hover:text-yellow-500"
        >
          <input
            type="checkbox"
            name="5"
            id="fiveStar"
            className="w-4 h-4 accent-yellow-500 cursor-pointer"
            checked={query.includes("5")}
            onChange={handleChange}
          />{" "}
          5 Star
        </label>

        <label
          htmlFor="fourStar"
          className="flex items-center gap-2 cursor-pointer hover:text-yellow-500"
        >
          <input
            type="checkbox"
            name="4"
            id="fourStar"
            className="w-4 h-4 accent-yellow-500 cursor-pointer"
            checked={query.includes("4")}
            onChange={handleChange}
          />{" "}
          4 Star
        </label>

        <label
          htmlFor="threeStar"
          className="flex items-center gap-2 cursor-pointer hover:text-yellow-500"
        >
          <input
            type="checkbox"
            name="3"
            id="threeStar"
            className="w-4 h-4 accent-yellow-500 cursor-pointer"
            checked={query.includes("3")}
            onChange={handleChange}
          />{" "}
          3 Star
        </label>

        <label
          htmlFor="twoStar"
          className="flex items-center gap-2 cursor-pointer hover:text-yellow-500"
        >
          <input
            type="checkbox"
            name="2"
            id="twoStar"
            className="w-4 h-4 accent-yellow-500 cursor-pointer"
            checked={query.includes("2")}
            onChange={handleChange}
          />{" "}
          2 Star
        </label>

        <label
          htmlFor="oneStar"
          className="flex items-center gap-2 cursor-pointer hover:text-yellow-500"
        >
          <input
            type="checkbox"
            name="1"
            id="oneStar"
            className="w-4 h-4 accent-yellow-500 cursor-pointer"
            checked={query.includes("1")}
            onChange={handleChange}
          />{" "}
          1 Star
        </label>
      </form>
    </div>
  );
}
