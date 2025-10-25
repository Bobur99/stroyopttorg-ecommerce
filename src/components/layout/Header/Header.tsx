import { Link } from "react-router-dom";
import NavbarTop from "./NavbarTop";
import Logo from "../../../assets/icons/logo.svg";
import PresentIcon from "../../../assets/icons/presentIcon.svg";
import ProfileIcon from "../../../assets/icons/profileIcon.svg";
import GraphIcon from "../../../assets/icons/graphIcon.svg";
import SavedIcon from "../../../assets/icons/savedIcon.svg";
import CartIcon from "../../../assets/icons/cartIcon.svg";
import CatalogMenu from "../../../pages/home/components/CatalogMenu/CatalogMenu";
import { useEffect, useState } from "react";
import CatalogButton from "./CatalogButton";
import SearchBar from "./SearchBar";
import { useSelector } from "react-redux";
import type { RootState } from "@/features/store";

const menuItems = [
  { icon: PresentIcon, alt: "PresentIcon", label: "Все акции" },
  { icon: ProfileIcon, alt: "ProfileIcon", label: "Войти" },
  { icon: GraphIcon, alt: "GraphIcon", label: "Сравнение" },
  { icon: SavedIcon, alt: "SavedIcon", label: "Избранное", count: 3 },
  { icon: CartIcon, alt: "CartIcon", label: "Корзина", count: 5 },
];

function Header() {
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [scaleY, setScaleY] = useState(true);
  const favoritesCount = useSelector(
    (state: RootState) => state.favorites.items.length
  );
  const cartCount = useSelector((state: RootState) => state.cart.items.length);
  const compareCount = useSelector(
    (state: RootState) => state.compare.items.length
  );

  useEffect(() => {
    window.addEventListener("scroll", (e) => {
      if (window.pageYOffset > 70) {
        setScaleY(false);
      } else {
        setScaleY(true);
      }
    });
  }, []);

  console.log(window.pageYOffset);

  return (
    <header className="fixed top-0 left-0 w-full z-999 bg-white">
      <div className={`${scaleY ? "block" : "hidden"}`}>
        <NavbarTop />
      </div>
      <div className="container top-0">
        <nav className="flex justify-between py-7 flex-wrap xl:flex-nowrap">
          <div className="min-w-[215px] max-h-[54px] mr-2">
            <Link to={"/"}>
              <img className="w-full" src={Logo} alt="logo" />
            </Link>
          </div>

          <CatalogButton
            onClick={() => setIsCatalogOpen(!isCatalogOpen)}
            isActive={isCatalogOpen}
          />
          <SearchBar />

          <ul className="flex items-center gap-3 md:gap-7">
            {menuItems.map((item, i) => (
              <li key={i}>
                <Link
                  to={""}
                  className="flex flex-col items-center cursor-pointer"
                >
                  <div className="relative">
                    <img src={item.icon} alt={item.alt} />
                    {item.label === "Избранное" && favoritesCount > 0 && (
                      <sup className="absolute -top-3 -right-3 bg-red-500 text-white text-[10px] font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                        {favoritesCount}
                      </sup>
                    )}
                    {item.label === "Корзина" && cartCount > 0 && (
                      <sup className="absolute -top-3 -right-3 bg-red-500 text-white text-[10px] font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                        {cartCount}
                      </sup>
                    )}
                    {item.label === "Сравнение" && compareCount > 0 && (
                      <sup className="absolute -top-3 -right-3 bg-red-500 text-white text-[10px] font-semibold rounded-full w-5 h-5 flex items-center justify-center">
                        {compareCount}
                      </sup>
                    )}
                  </div>
                  <span className="hidden md:flex text-tx-gray-light text-[14px] pt-2 md:whitespace-nowrap">
                    {item.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex justify-between xl:hidden mt-[15px] w-full">
            <CatalogButton
              isMobile={true}
              isActive={isCatalogOpen}
              onClick={() => setIsCatalogOpen(!isCatalogOpen)}
            />
            <SearchBar isMobile={true} />
          </div>
        </nav>

        <CatalogMenu
          isOpen={isCatalogOpen}
          onClose={() => setIsCatalogOpen(false)}
        />
      </div>
    </header>
  );
}

export default Header;
