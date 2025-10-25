import { Swiper, SwiperSlide } from "swiper/react";
import { FiChevronLeft } from "react-icons/fi";
import { FiChevronRight } from "react-icons/fi";

import "./slider.css";

import { Navigation, Pagination } from "swiper/modules";
import SlideBanner from "../SlideBanner.tsx/SlideBanner";
function Slider() {
  return (
    <div className="header-banner">
      <button className="custom-prev h-[30px] w-[30px] left-[-15px] md:h-[30px] md:w-[30px] md:left-[-15px] xl:h-[60px] xl:w-[60px] xl:left-[-35px]">
        <FiChevronLeft className="text-[#2C333D] text-2xl" />
      </button>
      <Swiper
        slidesPerView={1}
        spaceBetween={30}
        loop={true}
        pagination={{
          clickable: true,
        }}
        navigation={{
          prevEl: ".custom-prev",
          nextEl: ".custom-next",
        }}
        modules={[Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide className="flex items-end md:items-center md:justify-start md:pl-[60px]">
          <SlideBanner />
        </SwiperSlide>
        <SwiperSlide className="flex items-end  md:items-center md:justify-start md:pl-[60px]">
          <SlideBanner />
        </SwiperSlide>
      </Swiper>
      <button className="custom-next h-[30px] w-[30px] right-[-15px] md:h-[30px] md:w-[30px] md:right-[-15px] xl:h-[60px] xl:w-[60px] xl:right-[-35px]">
        <FiChevronRight className="text-[#2C333D] text-2xl" />
      </button>
    </div>
  );
}

export default Slider;
