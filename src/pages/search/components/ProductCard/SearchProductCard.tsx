import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { addToCart, removeFromCart } from "@/features/cartSlice";
import { addToCompare, removeFromCompare } from "@/features/compareSlice";
import { toggleFavorite } from "@/features/favoritesSlice";
import type { RootState } from "@/features/store";
import type { Product } from "@/types/home";
import { BarChart2, Heart, ShoppingCart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";

interface SearchProductCardProps {
  product: Product;
}

function SearchProductCard({ product }: SearchProductCardProps) {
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

  return (
    <>
      {/* <div className="border rounded-lg p-4 bg-white shadow-sm hover:shadow-md transition">
        <div className="h-[150px] flex items-center justify-center">
          <img
            src={p.image}
            alt={p.name}
            className="max-h-full object-contain"
          />
        </div>
        <h3 className="mt-2 text-sm font-medium">{p.name}</h3>
        <div className="mt-1">
          <span className="font-bold">{p.price} ₽</span>
          {p.oldPrice && (
            <span className="line-through text-xs ml-2 text-gray-400">
              {p.oldPrice} ₽
            </span>
          )}
        </div>
        {p.discount && (
          <div className="text-green-600 text-xs mt-1">{p.discount}</div>
        )}
        <button className="mt-3 px-3 py-2 bg-blue-600 text-white rounded">
          Купить
        </button>
      </div> */}

      <Card className="p-4 h-full w-[308px] relative flex flex-col justify-between">
        {/* Бейдж ХИТ */}
        {product.isHit && (
          <Badge className="absolute top-3 left-3 border-1 border-orange-500 text-orange-500 bg-transparent">
            ХИТ
          </Badge>
        )}
        <div className="w-[248px] h-[202px]">
          <img
            src={product.image}
            alt={product.title}
            className=" object-contain mx-auto mb-3"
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
        <div className="flex items-center">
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
    </>
  );
}

export default SearchProductCard;
