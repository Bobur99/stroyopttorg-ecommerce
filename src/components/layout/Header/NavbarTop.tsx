import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { HiMenu, HiX } from "react-icons/hi";
import PresentIcon from "../../../assets/icons/presentIcon.svg";
import CallbackModal from "./CallbackModal";

function NavbarTop() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [callbackModalOpen, setCallbackModalOpen] = useState(false);

  const navItems = [
    { page: "О компании", to: "/about" },
    { page: "Оплата", to: "/" },
    { page: "Доставка", to: "/" },
    { page: "Возврат", to: "/" },
    { page: "Отзывы", to: "/comment" },
    { page: "Вопрос-ответ", to: "/answer" },
    { page: "Новости", to: "/" },
    { page: "Контакты", to: "/contacts" },
  ];

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [menuOpen]);

  return (
    <div className="border-b border-gray-300 py-2.5 ">
      <div className="container flex justify-between items-center">
        <button
          className="xl:hidden p-2 relative"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX size={26} /> : <HiMenu size={26} />}
        </button>

        <div
          className={`fixed inset-0 z-50 flex transition-opacity duration-500 ease-in-out ${
            menuOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
        >
          <div
            className={`fixed top-0 left-0 z-50 h-full w-[90%] md:w-[70%] max-w-[95%] bg-white text-tx-gray flex flex-col text-2xl transform transition-transform duration-500 ease-in-out
          ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        `}
          >
            <div className="h-[71px] flex items-center justify-between px-6">
              <h3 className="font-bold text-[#2E3032] text-[19px]">Меню</h3>

              <button
                className="p-2.5 bg-[#F2F6FC] rounded-[4px]"
                onClick={() => setMenuOpen(false)}
              >
                <HiX className="text-[#2A5E8D]" size={14} />
              </button>
            </div>

            <div className="flex flex-col">
              <NavLink
                to="/"
                onClick={() => setMenuOpen(false)}
                className="py-[18px] pl-[25px] font-medium text-[13px] border-t border-gray-300  flex items-center uppercase"
              >
                {" "}
                <img
                  className="text-[#16191E] mr-2.5"
                  width={21}
                  src={PresentIcon}
                  alt="Catalog btn icon"
                />
                <span>Все акции</span>
              </NavLink>
              {navItems.map((item, i) => (
                <NavLink
                  key={i}
                  to={item.to}
                  onClick={() => setMenuOpen(false)}
                  className="py-[18px] pl-[25px] font-medium text-[13px] border-t border-gray-300 uppercase"
                >
                  {item.page}
                </NavLink>
              ))}

              <div className="md:hidden border-t border-gray-300 pt-9">
                <ul className="flex flex-wrap justify-center gap-3 items-center">
                  <li>
                    <a
                      href="tel:+998900000000"
                      className="flex whitespace-nowrap font-medium text-[16px] text-black mr-3"
                    >
                      8 800 444 00 65
                    </a>
                  </li>
                  <button
                    className="py-3 px-4 bg-blue-ligth rounded-[4px] text-text-blue-dark text-[11px] uppercase"
                    onClick={() => setCallbackModalOpen(true)}
                  >
                    Заказать звонок
                  </button>
                  <CallbackModal
                    callbackModalOpen={callbackModalOpen}
                    onClose={() => setCallbackModalOpen(false)}
                  />
                  <li className="text-tx-gray text-[13px] whitespace-nowrap w-full text-center">
                    Ежедневно, с 8:00 до 18:00
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div
            className={` xl:hidden flex-1 bg-[#011120]/85 z-40 transition-opacity duration-500 ease-in-out ${
              menuOpen
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
            onClick={() => setMenuOpen(false)}
          ></div>
        </div>

        <ul className="hidden xl:flex gap-7 text-tx-gray mx-4">
          {navItems.map((item, i) => (
            <li>
              <NavLink key={i} to={item.to}>
                {item.page}
              </NavLink>
            </li>
          ))}
        </ul>

        <ul className="flex gap-2.5 items-center">
          <li className="text-tx-gray whitespace-nowrap hidden md:flex">
            Ежедневно, с 8:00 до 18:00
          </li>
          <li>
            <a href="tel:+998900000000" className="whitespace-nowrap">
              8 800 444 00 65
            </a>
          </li>
          <button
            className="p-3 bg-blue-ligth rounded-[4px] text-text-blue-dark"
            onClick={() => setCallbackModalOpen(true)}
          >
            Заказать звонок
          </button>

          <CallbackModal
            callbackModalOpen={callbackModalOpen}
            onClose={() => setCallbackModalOpen(false)}
          />
        </ul>
      </div>
    </div>
  );
}

export default NavbarTop;
