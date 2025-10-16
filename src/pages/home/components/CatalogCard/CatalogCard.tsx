import type { CatalogItem } from "@/types/home";
import { Link } from "react-router-dom";

type CatalogCardProps = {
  item: CatalogItem;
};

function CatalogCard({ item }: CatalogCardProps) {
  const special = item.isSpecial;

  return (
    <Link to={''}
      className={`flex flex-col justify-center items-center rounded-2xl py-4 px-6 max-w-[185px] w-full h-[197px] ${
        special ? "bg-white border-1 border-gray-200" : "bg-gray-100"
      }`}
    >
       <img src={item.icon} alt={item.title} />
      <p className="mt-5 font-medium text-[15px] text-[#3B3C3F] text-center">{item.title}</p>
    </Link>
  );
}

export default CatalogCard;


//  <Link to={''}
//       className={`flex flex-col justify-center items-center rounded-2xl py-4 px-6 max-w-[185px] w-full h-[197px] ${
//         special ? "bg-white border-1 border-gray-200" : "bg-gray-100"
//       }`}
//     >
//        <img src={item.icon} alt={item.title} />
//       <p className="mt-5 font-medium text-[15px] text-[#3B3C3F] text-center">{item.title}</p>
//     </Link>