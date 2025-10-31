import { useState } from "react";
import { Heart, BarChart2, ShoppingCart } from "lucide-react";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Drill from "@/assets/images/drill-hitSales.svg";
import Faucet from "@/assets/images/faucet-hitSales.svg";
import Cord from "@/assets/images/cord-hitSales.svg";
import Toilet from "@/assets/images/toilet-hitSales.svg";
import Adhesive from "@/assets/images/adhesive-hitSales.svg";
import type { Product } from "@/types/home";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "@/pages/home/components/Bestoffers/Bestoffers.css";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "@/features/store";
import { addToCart, removeFromCart } from "@/features/cartSlice";
import { addToCompare, removeFromCompare } from "@/features/compareSlice";
import { toggleFavorite } from "@/features/favoritesSlice";

const products: Product[] = [
  {
    id: 11,
    category: "tools",
    title: "Перфоратор универсальный Wander X645-46 GF 1450W",
    price: 12789,
    oldPrice: 15999,
    discount: 15,
    image: Drill,
    isHit: false,
    status: "",
  },
  {
    id: 21,
    category: "plumbing",
    title: "Смеситель Faris G-120 для раковины",
    price: 1789,
    image: Faucet,
    isHit: false,
    status: "распродажа",
  },
  {
    id: 31,
    category: "garden",
    title: "Триммерная леска «Спираль-100»",
    price: 260,
    oldPrice: 312,
    discount: 10,
    image: Cord,
    isHit: false,
    status: "",
  },
  {
    id: 41,
    category: "home",
    title: "Унитаз подвесной Aragio с двойным сливом",
    price: 12789,
    oldPrice: 15999,
    discount: 12,
    image: Toilet,
    isHit: false,
    status: "новинка",
  },
  {
    id: 51,
    category: "home",
    title: "Клей для напольных покрытий Porret",
    price: 12789,
    oldPrice: 15999,
    discount: 12,
    image: Adhesive,
    isHit: false,
    status: "",
  },
  {
    id: 61,
    category: "home",
    title: "Клей для напольных покрытий Porret",
    price: 12789,
    oldPrice: 15999,
    discount: 12,
    image: Adhesive,
    isHit: false,
    status: "",
  },
];

export default function Bestoffers() {
  const [filter, setFilter] = useState("all");

  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.items);
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const compareItems = useSelector((state: RootState) => state.compare.items);

  const handleCartClick = (product: Product) => {
    if (cartItems.find((item) => item.id === product.id)) {
      dispatch(removeFromCart(product.id));
    } else {
      dispatch(addToCart(product));
    }
  };

  const handleCompareClick = (product: Product) => {
    if (compareItems.find((item) => item.id === product.id)) {
      dispatch(removeFromCompare(product.id));
    } else {
      dispatch(addToCompare(product));
    }
  };

  const filteredProducts =
    filter === "all" ? products : products.filter((p) => p.category === filter);

  return (
    <section className="my-[90px]">
      <h2 className="text-3xl font-bold mb-6 text-[#2C333D]">
        Лучшие предложения
      </h2>

      {/* Фильтры */}
      <div className="overflow-x-auto">
        <ToggleGroup
          type="single"
          value={filter}
          onValueChange={(val) => setFilter(val || "all")}
          className="flex gap-3 mb-8"
        >
          <ToggleGroupItem
            className="py-4 px-5 rounded-[6px] font-medium text-[14px] data-[state=on]:bg-blue-100 data-[state=on]:text-blue-dark data-[state=on]:border-blue-100 text-[#5B5B5C] hover:bg-blue-100 hover:text-blue-dark hover:border-blue-100 border-1 border-[#F2F4F5]"
            value="all"
          >
            Все товары
          </ToggleGroupItem>
          <ToggleGroupItem
            className="py-4 px-5 rounded-[6px] font-medium text-[14px] data-[state=on]:bg-blue-100 data-[state=on]:text-blue-dark data-[state=on]:border-blue-100 text-[#5B5B5C] hover:bg-blue-100 hover:text-blue-dark hover:border-blue-100 border-1 border-[#F2F4F5]"
            value="tools"
          >
            Инструменты
          </ToggleGroupItem>
          <ToggleGroupItem
            className="py-4 px-5 rounded-[6px] font-medium text-[14px] data-[state=on]:bg-blue-100 data-[state=on]:text-blue-dark data-[state=on]:border-blue-100 text-[#5B5B5C] hover:bg-blue-100 hover:text-blue-dark hover:border-blue-100 border-1 border-[#F2F4F5]"
            value="plumbing"
          >
            Сантехника
          </ToggleGroupItem>
          <ToggleGroupItem
            className="py-4 px-5 rounded-[6px] font-medium text-[14px] data-[state=on]:bg-blue-100 data-[state=on]:text-blue-dark data-[state=on]:border-blue-100 text-[#5B5B5C] hover:bg-blue-100 hover:text-blue-dark hover:border-blue-100 border-1 border-[#F2F4F5]"
            value="home"
          >
            Для дома
          </ToggleGroupItem>
          <ToggleGroupItem
            className="py-4 px-5 rounded-[6px] font-medium text-[14px] data-[state=on]:bg-blue-100 data-[state=on]:text-blue-dark data-[state=on]:border-blue-100 text-[#5B5B5C] hover:bg-blue-100 hover:text-blue-dark hover:border-blue-100 border-1 border-[#F2F4F5]"
            value="garden"
          >
            Для сада
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      {false && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-5">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="p-4 relative flex flex-col justify-between"
            >
              {/* Бейдж ХИТ */}
              {product.isHit && (
                <Badge className="absolute top-3 left-3 border-1 border-orange-500 text-orange-500 bg-transparent">
                  ХИТ
                </Badge>
              )}

              {product.status && (
                <Badge
                  className={`absolute top-2 left-2 border-1 rounded-[5px] font-medium text-[13px]
        ${product.status === "новинка" ? "border-green-500 text-green-500" : ""}
        ${product.status === "распродажа" ? "border-red-500 text-red-500" : ""}
        bg-transparent`}
                >
                  {product.status.toUpperCase()}
                </Badge>
              )}

              <img
                src={product.image}
                alt={product.title}
                className="h-36 object-contain mx-auto mb-3"
              />

              <div>
                <span className="font-normal text-[13px] text-[#A8ADB2] inline-block mb-3">
                  Артикул: XJ89YHGO
                </span>
                <h3 className="text-sm font-medium mb-3 line-clamp-2">
                  {product.title}
                </h3>
              </div>

              {/* Цена */}
              <div className="mb-3 flex items-center">
                {product.oldPrice && (
                  <span className="font-normal text-[15px] text-gray-400 line-through mr-2">
                    {product.oldPrice.toLocaleString()} ₽
                  </span>
                )}
                <span className="text-lg font-medium text-[20px] text-blue-900">
                  {product.price.toLocaleString()} ₽
                </span>
                {product.discount && (
                  <span className="inline-block rounded-[4px] text-white px-[5px]  py-[8px] ml-2 bg-[#1B9665] font-bold text-[11px]">
                    -{product.discount}%
                  </span>
                )}
              </div>

              {/* Кнопки */}
              <div className="flex items-center gap-2">
                <Button className="flex-1 bg-blue-dark hover:bg-blue-500">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Купить
                </Button>
                <Button variant="outline" size="icon">
                  <Heart className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <BarChart2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      <div className="BOffSwipper relative">
        {/* Кнопки навигации */}
        <div className="offers-prev h-[30px] w-[30px] left-[-15px] md:h-[30px] md:w-[30px] md:left-[-15px] xl:h-[40px] xl:w-[40px] xl:left-[-20px]">
          <FiChevronLeft className="text-[#2C333D] text-2xl" />
        </div>
        <div className="offers-next h-[30px] w-[30px] right-[-15px] md:h-[30px] md:w-[30px] md:right-[-15px] xl:h-[40px] xl:w-[40px] xl:right-[-20px]">
          <FiChevronRight className="text-[#2C333D] text-2xl" />
        </div>

        <Swiper
          slidesPerView={2}
          spaceBetween={30}
          loop={true}
          navigation={{
            nextEl: ".offers-next",
            prevEl: ".offers-prev",
          }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 10 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 25 },
            1280: { slidesPerView: 5, spaceBetween: 30 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {filteredProducts.map((product) => (
            <SwiperSlide key={product.id}>
              <Card className="p-4 h-full w-[308px] relative flex flex-col justify-between">
                {/* Бейдж ХИТ */}
                {product.isHit && (
                  <Badge className="absolute top-3 left-3 border-1 border-orange-500 text-orange-500 bg-transparent">
                    ХИТ
                  </Badge>
                )}

                {product.status && (
                  <Badge
                    className={`absolute top-2 left-2 border-1 rounded-[5px] font-medium text-[13px]
        ${product.status === "новинка" ? "border-green-500 text-green-500" : ""}
        ${product.status === "распродажа" ? "border-red-500 text-red-500" : ""}
        bg-transparent`}
                  >
                    {product.status.toUpperCase()}
                  </Badge>
                )}

                <div className="w-[248px] h-[202px]">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="object-contain mx-auto mb-3"
                  />
                </div>

                <div>
                  <span className="font-normal text-[13px] text-[#A8ADB2] inline-block mb-3">
                    Артикул: XJ89YHGO
                  </span>
                  <h3 className="text-sm font-medium mb-3 line-clamp-2">
                    {product.title}
                  </h3>
                </div>

                {/* Цена */}
                <div className="mb-3 flex items-center">
                  {product.oldPrice && (
                    <span className="font-normal text-[15px] text-gray-400 line-through mr-2">
                      {product.oldPrice.toLocaleString()} ₽
                    </span>
                  )}
                  <span className="text-lg font-medium text-[20px] text-blue-900">
                    {product.price.toLocaleString()} ₽
                  </span>
                  {product.discount && (
                    <span className="inline-block rounded-[4px] text-white px-[5px]  py-[8px] ml-2 bg-[#1B9665] font-bold text-[11px]">
                      -{product.discount}%
                    </span>
                  )}
                </div>

                {/* Кнопки */}
                <div className="flex items-center gap-2">
                  <Button
                    className={`flex-1 border-1 transition-all duration-200
    ${
      cartItems.find((item) => item.id === product.id)
        ? "border-blue-300 bg-white text-blue-500 hover:bg-blue-50"
        : "bg-blue-dark text-white hover:bg-blue-500"
    }`}
                    onClick={() => handleCartClick(product)}
                  >
                    {!cartItems.find((item) => item.id === product.id) && (
                      <ShoppingCart className="w-4 h-4 mr-2" />
                    )}
                    {cartItems.find((item) => item.id === product.id)
                      ? "Добавлено"
                      : "Купить"}
                  </Button>

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => dispatch(toggleFavorite(product.id))}
                  >
                    <Heart
                      className={`w-4 h-4 transition ${
                        favorites.includes(product.id)
                          ? "fill-red-500 text-red-500"
                          : "text-gray-500"
                      }`}
                    />
                  </Button>
                  {/* <Button variant="outline" size="icon">
                    <BarChart2 className="w-4 h-4" />
                  </Button> */}

                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => handleCompareClick(product)}
                  >
                    <BarChart2
                      className={`w-4 h-4 transition ${
                        compareItems.find((item) => item.id === product.id)
                          ? "fill-blue-500 text-blue-500"
                          : "text-gray-500"
                      }`}
                    />
                  </Button>
                </div>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
