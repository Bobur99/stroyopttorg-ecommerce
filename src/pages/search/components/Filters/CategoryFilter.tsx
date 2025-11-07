interface CategoryFilterProps {
  products: any[];
  selected: string | null;
  onSelect: (cat: string | null) => void;
}

const categoryTranslations: Record<string, string> = {
  tools: "Инструменты",
  plumbing: "Электроника",
  garden: "Сад и дом",
  home: "Мебель",
};

const CategoryFilter: React.FC<CategoryFilterProps> = ({ products, selected, onSelect }) => {
  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <div>
      <ul className="space-y-2">
        {categories.map((cat) => {
          const count = products.filter((p) => p.category === cat).length;
          return (
            <li
              key={cat}
              onClick={() => onSelect(selected === cat ? null : cat)}
              className={`flex justify-between items-center cursor-pointer p-2 rounded-md ${
                selected === cat ? "bg-blue-100" : "hover:bg-gray-100"
              }`}
            >
              <span>{categoryTranslations[cat] || cat}</span>
              <span className="text-sm text-gray-500 border-1 border-[#F3F3F3] py-[5px] px-[8px] rounded-[900px]">{count}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default CategoryFilter;
