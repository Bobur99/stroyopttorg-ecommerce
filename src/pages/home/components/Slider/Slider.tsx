import { Swiper, SwiperSlide } from "swiper/react";
import { FiChevronLeft } from "react-icons/fi";
import { FiChevronRight } from "react-icons/fi";

import "./slider.css";

import { Navigation, Pagination } from "swiper/modules";
import SlideBanner from "../SlideBanner.tsx/SlideBanner";
function Slider() {
  return (
    <div>
      <button className="custom-prev">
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
        <SwiperSlide className="flex justify-start">
          <SlideBanner />
        </SwiperSlide>
        <SwiperSlide><SlideBanner /></SwiperSlide>
      </Swiper>
      <button className="custom-next">
        <FiChevronRight className="text-[#2C333D] text-2xl" />
      </button>
    </div>
  );
}

export default Slider;
