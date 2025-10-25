import type { ReactNode } from "react";
import { IoChevronForward } from "react-icons/io5";

type Props = {
  children: ReactNode;
};

function BannerButtonLink({ children }: Props) {
  return (
    <button className="py-6 px-7 max-w-[252px] leading-[17px] w-full bg-btn-black text-white rounded-[8px] uppercase font-display font-bold text-[12px] flex justify-between items-center">
      {children}
      <IoChevronForward className="text-xl" />
    </button>
  );
}

export default BannerButtonLink;
