import type { CatalogItem } from "@/types/home";

type CatalogCardProps = {
  item: CatalogItem;
};

function CatalogCard({ item }: CatalogCardProps) {
  const special = item.isSpecial;

  return (
    <button
      className={`flex flex-col justify-center items-center rounded-2xl py-4 px-6 max-w-[185px] w-full h-[197px] ${
        special ? "bg-white border-1 border-gray-200" : "bg-gray-100"
      }`}
    >
       <img src={item.icon} alt={item.title} />
      <p className="mt-5 font-medium text-[15px] text-[#3B3C3F]">{item.title}</p>
    </button>
  );
}

export default CatalogCard;
