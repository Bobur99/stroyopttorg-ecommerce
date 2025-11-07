import { useSearchParams } from "react-router-dom";
import SearchProductCard from "./components/ProductCard/SearchProductCard";
import Drill from "@/assets/images/drill-hitSales.svg";
import Faucet from "@/assets/images/faucet-hitSales.svg";
import Cord from "@/assets/images/cord-hitSales.svg";
import Toilet from "@/assets/images/toilet-hitSales.svg";
import Adhesive from "@/assets/images/adhesive-hitSales.svg";
import CategoryFilter from "./components/Filters/CategoryFilter";
import PriceFilter from "./components/Filters/PriceFilter";
import SortDropdown from "./components/Filters/SortDropdown";
import { useMemo, useState } from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const mockProducts = [
  {
    id: 1,
    category: "tools",
    title: "Перфоратор универсальный Wander X645-46 GF 1450W",
    price: 12789,
    oldPrice: 15999,
    discount: 15,
    image: Drill,
    isHit: true,
  },
  {
    id: 2,
    category: "plumbing",
    title: "Смеситель Faris G-120 для раковины",
    price: 1789,
    image: Faucet,
    isHit: true,
  },
  {
    id: 3,
    category: "garden",
    title: "Триммерная леска «Спираль-100»",
    price: 260,
    oldPrice: 312,
    discount: 10,
    image: Cord,
    isHit: true,
  },
  {
    id: 4,
    category: "home",
    title: "Унитаз подвесной Aragio с двойным сливом",
    price: 12789,
    oldPrice: 15999,
    discount: 12,
    image: Toilet,
    isHit: false,
  },
  {
    id: 5,
    category: "home",
    title: "Клей для напольных покрытий Porret",
    price: 12789,
    oldPrice: 15999,
    discount: 12,
    image: Adhesive,
    isHit: false,
  },
];

// function SearchPage() {
//   const [params] = useSearchParams();
//   const query = params.get("query") ?? "";

//   const filteredProducts = query
//     ? mockProducts.filter((item) =>
//         item.title.toLowerCase().includes(query.toLowerCase())
//       )
//     : [];

//   return (
//     <div className="container mx-auto px-4 py-8">
//       <h1 className="text-5xl font-bold mb-4 text-[#2C333D] leading-[54px]">
//         {query
//           ? `По запросу «${query}» найдено ${filteredProducts.length} товаров`
//           : "Введите запрос для поиска"}
//       </h1>

//       {!query && (
//         <p className="text-gray-500">
//           Введите ключевое слово в поиск, например: <b>дрель</b>
//         </p>
//       )}

//       {query && (
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {filteredProducts.length > 0 ? (
//             filteredProducts.map((product) => <SearchProductCard key={product.id} product={product} />)
//           ) : (
//             <p className="text-gray-500 col-span-full">
//               Ничего не найдено по запросу «{query}»
//             </p>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

function SearchPage() {
  const [params] = useSearchParams();
  const query = params.get("query") ?? "";

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 60000]);
  const [sortOption, setSortOption] = useState<string>("asc");

  const filteredProducts = useMemo(() => {
    let products = mockProducts.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );

    if (selectedCategory) {
      products = products.filter((p) => p.category === selectedCategory);
    }

    products = products.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    if (sortOption === "asc") {
      products.sort((a, b) => a.price - b.price);
    } else if (sortOption === "desc") {
      products.sort((a, b) => b.price - a.price);
    }

    return products;
  }, [query, selectedCategory, priceRange, sortOption]);

  return (
    <div className="container">
      <h1 className="text-5xl font-bold text-[#2C333D] pt-5 pb-[50px]">
        По запросу «{query}» найдено {filteredProducts.length} товаров
      </h1>
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-8">
        {/* Левая колонка — фильтры */}
        <div className="space-y-8">
          {/* <CategoryFilter
            products={mockProducts}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />
          <PriceFilter range={priceRange} onChange={setPriceRange} /> */}

          <Accordion type="multiple" defaultValue={["category", "price"]} className="w-full space-y-4">
            {/* Категории */}
            <AccordionItem value="category" className="border-b-0 mb-0">
              <AccordionTrigger className="[&>svg]:h-4 [&>svg]:w-4 hover:no-underline text-[18px] text-[#414446]">Категории</AccordionTrigger>
              <AccordionContent>
                <CategoryFilter
                  products={mockProducts}
                  selected={selectedCategory}
                  onSelect={setSelectedCategory}
                />
              </AccordionContent>
            </AccordionItem>

            {/* Цена */}
            <AccordionItem value="price">
              <AccordionTrigger className="[&>svg]:h-4 [&>svg]:w-4 hover:no-underline text-[18px] text-[#414446]">Цена, ₽</AccordionTrigger>
              <AccordionContent>
                <PriceFilter range={priceRange} onChange={setPriceRange} />
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Правая часть — товары */}
        <div>
          <div className="flex justify-between items-center mb-6">
            <SortDropdown value={sortOption} onChange={setSortOption} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <SearchProductCard key={product.id} product={product} />
              ))
            ) : (
              <p className="text-gray-500 col-span-full">
                Ничего не найдено по запросу «{query}»
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchPage;
