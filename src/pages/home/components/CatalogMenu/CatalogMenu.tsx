import type { CatalogMenuProps, Category } from "@/types/home";
import { useEffect, useState } from "react";
import { HiX } from "react-icons/hi";
import { IoChevronForward } from "react-icons/io5";



const categories: Category[] = [
  {
    name: "Водо-газоснабжение, отопление, вентиляция",
    subcategories: [],
  },
  {
    name: "Общестроительные материалы",
    subcategories: [],
  },
  {
    name: "Всё для сауны и бани",
    subcategories: [],
  },
  {
    name: "Инструмент",
    subcategories: [
      {
        name: "Водо-газоснабжение, отопление, вентиляция",
        sections: [
          "Вибротехника и комплектующие",
          "Генераторы и комплектующие",
          "Дрели, шуруповерты и гайковерты",
          "Краскопульты электрические, компрессоры, гвоздезабиватели",
          "Миксеры строительные",
          "Отбойные молотки",
          "Перфораторы",
          "Граверы",
          "Фрезеры",
          "Шлифовальные машины и многофункциональный инструмент",
          "Штроборезы и приспособления",
          "Электролобзики",
          "Мотопомпы и комплектующие",
          "Мультиметры",
          "Пилы",
          "Плиткорез",
          "Пневмоинструменты, компрессоры и комплектующие",
          "Пуско-зарядные и зарядные устройства",
          "Расходные материалы и оснастка для электроинструмента",
          "Стабилизаторы напряжения",
        ],
      },
      {
        name: "Измерительный инструмент",
        sections: ["Рулетки", "Уровни"],
      },
    ],
  },
  {
    name: "Отделочные материалы",
    subcategories: [],
  },
  {
    name: "Сантехника",
    subcategories: [
      {
        name: "Смесители",
        sections: ["Кухонные", "Для ванной"],
      },
    ],
  },
  {
    name: "Метизные, такелажные и скобяные изделия",
    subcategories: [],
  },
  {
    name: "Спецодежда и средства индивидуальной и пожарной защиты",
    subcategories: [],
  },
  {
    name: "Столярные изделия",
    subcategories: [],
  },
  {
    name: "Товары для дома, сада и огорода",
    subcategories: [],
  },
  {
    name: "Электротовары",
    subcategories: [],
  },
];

function CatalogMenu({ isOpen, onClose }: CatalogMenuProps) {
  const [activeCategory, setActiveCategory] = useState<Category | null>(null);
  const [activeSubcategory, setActiveSubcategory] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (!isOpen) {
      setActiveCategory(null);
      setActiveSubcategory(null);
    }

    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div
        onMouseLeave={onClose}
        className={`md:flex hidden absolute z-55 left-0 right-0 bg-[#F9FAFB] shadow-xl p-6 
    transform transition-transform duration-300 ease-out w-full
    ${isOpen ? "opacity-100 pointer-events-auto" : " opacity-0 pointer-events-none"}
  `}
      >
        <div className="container mx-auto flex gap-[30px] z-55">
          <div className="w-1/3 h-full">
            {categories ? (
              <ul>
                {categories.map((cat) => (
                  <li
                    key={cat.name}
                    className={`flex justify-between items-center  py-3 px-4 border-b border-b-gray-300 cursor-pointer text-[13px] uppercase font-medium
                  ${
                    activeCategory?.name === cat.name
                      ? "bg-blue-dark text-white"
                      : "bg-white"
                  }`}
                    onMouseEnter={() => {
                      setActiveCategory(cat);
                      setActiveSubcategory(null);
                    }}
                  >
                    {cat.name}{" "}
                    <IoChevronForward
                      className={`text-xs text-gray-500 ${
                        activeCategory?.name === cat.name && "text-white"
                      }`}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-gray-400 text-sm">Выберите подкатегорию</div>
            )}
          </div>

          <div className="w-1/3 h-full">
            {activeCategory ? (
              <ul>
                {activeCategory.subcategories.map((sub) => (
                  <li
                    key={sub.name}
                    className={`py-3 px-4 border-b border-b-gray-300 cursor-pointer text-[13px] font-medium bg-white 
                      ${
                        activeSubcategory === sub.name
                          ? "hover:text-blue-dark text-blue-dark"
                          : " text-[#2C3033]"
                      }`}
                    onMouseEnter={() => {
                      setActiveSubcategory(sub.name);
                    }}
                  >
                    {sub.name}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-gray-400 text-sm">Выберите подкатегорию</div>
            )}
          </div>

          <div className="w-1/3  h-[610px] overflow-y-auto">
            {activeSubcategory && activeCategory ? (
              <ul className="flex flex-col flex-wrap">
                {activeCategory.subcategories
                  .find((sub) => sub.name === activeSubcategory)
                  ?.sections.map((section, i) => (
                    <li
                      key={i}
                      className="py-3 px-4 cursor-pointer hover:text-blue-dark text-sm"
                    >
                      {section}
                    </li>
                  ))}
              </ul>
            ) : (
              <div className="text-gray-400 text-sm">Выберите раздел</div>
            )}
          </div>
        </div>
      </div>

      {/* mobile */}
      <div
        className={`md:hidden fixed inset-0 z-99 flex transition-opacity duration-500 ease-in-out ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className={`md:hidden pt-6 z-99 fixed top-0 left-0 bottom-0 w-[90%] max-w-[95%] bg-white  transform transition-transform duration-500 ease-in-out ${
            isOpen ? "translate-x-0 " : "-translate-x-full "
          }`}
        >
          <div className=" h-sc overflow-y-auto ">
            <div className="h-[71px] flex items-center justify-between px-6">
              <h3
                className="font-bold text-[#2E3032] text-[19px]"
                onClick={() => {
                  if (activeSubcategory) {
                    setActiveSubcategory(null); // назад к подкатегориям
                  } else if (activeCategory) {
                    setActiveCategory(null); // назад к категориям
                  }
                }}
              >
                {activeSubcategory ? (
                  <> ← {activeSubcategory} </>
                ) : activeCategory ? (
                  <> ← {activeCategory.name} </>
                ) : (
                  "Категории каталога"
                )}
              </h3>

              <button
                className="p-2.5 bg-[#F2F6FC] rounded-[4px]"
                onClick={onClose}
              >
                <HiX className="text-[#2A5E8D]" size={14} />
              </button>
            </div>

            {activeCategory === null && (
              <ul>
                {categories.map((cat) => (
                  <li
                    key={cat.name}
                    className={`test flex justify-between items-center p-3 border-b border-gray-300 cursor-pointer  ${
                    activeCategory === cat.name
                      ? "bg-blue-dark text-white"
                      : "bg-white"
                  }`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat.name}
                    <IoChevronForward
                      className={`text-xl text-gray-500
                         ${
                    activeCategory === cat.name
                      ? "bg-blue-dark text-white"
                      : "bg-white"
                  }`}
                    />
                  </li>
                ))}
              </ul>
            )}

            {activeCategory && !activeSubcategory && (
              <div>
                <ul>
                  {activeCategory.subcategories.map((sub) => (
                    <li
                      key={sub.name}
                      className="flex justify-between items-center p-3 border-b border-gray-300 cursor-pointer"
                      onClick={() => setActiveSubcategory(sub.name)}
                    >
                      {sub.name}
                      <IoChevronForward
                      className={`text-xl text-gray-500`}
                    />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeSubcategory && (
              <div>
                <ul>
                  {activeCategory?.subcategories
                    .find((sub) => sub.name === activeSubcategory)
                    ?.sections.map((section, i) => (
                      <li
                        key={i}
                        className="p-3 border-b border-gray-300 cursor-pointer"
                      >
                        {section}
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div
          className={` md:hidden flex-1 bg-[#011120]/85 z-40 transition-opacity duration-500 ease-in-out ${
            isOpen
              ? "opacity-100 pointer-events-auto"
              : "opacity-0 pointer-events-none"
          }`}
          onClick={onClose}
        ></div>
      </div>
    </>
  );
}

export default CatalogMenu;
