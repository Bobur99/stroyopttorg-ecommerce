import React from "react";
import CatalogBtnIcon from "../../../assets/icons/catalogBtnIcon.svg"; 
import CatalogBtnXIcon from "../../../assets/icons/xIcon.svg"; 

interface CatalogButtonProps {
  onClick: () => void;
  isMobile?: boolean;
  isActive?: boolean;
}

const CatalogButton: React.FC<CatalogButtonProps> = ({ onClick, isMobile, isActive }) => {
  return (
    <button
      onClick={onClick}
      className={`flex items-center px-7 py-4 rounded-[8px] cursor-pointer ${
        isMobile ? "xl:hidden" : "hidden xl:flex"}
        ${isActive ? "bg-black" : "bg-blue-dark"}`}
    >
      <img width={18} src={isActive ? CatalogBtnXIcon: CatalogBtnIcon} alt="Catalog btn icon" />
      <span className="text-white uppercase font-bold ml-3">Каталог</span>
    </button>
  );
};

export default CatalogButton;
