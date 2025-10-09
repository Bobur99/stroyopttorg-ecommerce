import type { DiscountItem } from "@/types/home";

type DiscountItemProps = {
  item: DiscountItem;
};

function Discounts({ item }: DiscountItemProps) {
  return (
      <div
        className={`discount-card bg-cover bg-center py-11 px-9 rounded-[8px]`}
        style={{ backgroundImage: `url(${item.img})` }}
      >
        <div className="discount-content">
          <h3 className="font-medium text-[22px] text-[#2C333D] max-w-[178px] leading-[26px]">{item.title}</h3>
          <button className="font-bold text-[14px] text-white bg-black py-[6px] px-[8px] rounded-[8px] mt-[7px]">до -{item.value}%</button>
        </div>
      </div>
  );
}

export default Discounts;
