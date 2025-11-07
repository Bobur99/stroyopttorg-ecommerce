import React, { useEffect, useState } from "react";
import SearchIcon from "../../../assets/icons/searchIcon.svg";
import { useLocation, useNavigate } from "react-router-dom";

interface SearchBarProps {
  isMobile?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ isMobile }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const params = new URLSearchParams(location.search);
  const initialQuery = params.get("query") ?? "";

  const [query, setQuery] = useState<string>(initialQuery);

  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setQuery(p.get("query") ?? "");
  }, [location.search]);

  const submitSearch = (q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    navigate(`/search?query=${encodeURIComponent(trimmed)}`);
    setQuery("");
  };

  const handleSubmit: React.FormEventHandler = (e) => {
    e.preventDefault();
    submitSearch(query);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex w-full max-w-[800px] xl:max-w-[660px] bg-blue-dark rounded-[8px] ml-4  xl:mx-4 ${
        isMobile ? "" : "hidden xl:flex"
      }`}
    >
      <input
        className="bg-white m-[4px] p-4 w-full rounded-[8px] focus:outline-none focus:ring-0"
        type="text"
        placeholder="Найти среди 50000 товаров. Например: Дрель Bosch"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        aria-label="Поиск товаров"
      />
      <button
        type="submit"
        className="flex items-center justify-center py-4 pl-4 pr-5"
        aria-label="Искать"
      >
        <img width={20} height={20} src={SearchIcon} alt="Search Icon" />
      </button>
    </form>
  );
};

export default SearchBar;
