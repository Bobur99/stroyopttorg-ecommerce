import React from "react";
import SearchIcon from "../../../assets/icons/searchIcon.svg"; 

interface SearchBarProps {
  isMobile?: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ isMobile }) => {
  return (
    <div
      className={`flex w-full max-w-[800px] xl:max-w-[660px] bg-blue-dark rounded-[8px] ml-4  xl:mx-4 ${
        isMobile ? "" : "hidden xl:flex"
      }`}
    >
      <input
        className="bg-white m-[4px] p-4 w-full rounded-[8px] focus:outline-none focus:ring-0"
        type="text"
        placeholder="Найти среди 50000 товаров. Например: Дрель Bosch"
      />
      <button className="flex items-center justify-center py-4 pl-4 pr-5">
        <img width={20} height={20} src={SearchIcon} alt="Search Icon" />
      </button>
    </div>
  );
};

export default SearchBar;
