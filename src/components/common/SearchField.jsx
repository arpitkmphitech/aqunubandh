import { SEARCH_ICON } from "@/lib/images";
import useSearch from "@/hooks/useSearch";
import { useEffect } from "react";
import { useLocation } from "react-router";

const SearchField = () => {
  const { pathname } = useLocation();
  const { search, setSearch } = useSearch();

  useEffect(() => {
    setSearch("");
  }, [pathname]);

  return (
    <div className="bg-white px-5 py-3 rounded-[16px] flex items-center gap-3 max-w-[420px]">
      <img src={SEARCH_ICON} alt="SEARCH_ICON" />
      <input
        type="text"
        className="placeholder:text-grey text-lg font-medium flex-1 bg-fill text-black focus:outline-none border-none"
        placeholder="Search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchField;
