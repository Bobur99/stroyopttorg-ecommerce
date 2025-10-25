import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";

import "./BrandsSlider.css";

// Импорт логотипов
import Ceramin from "@/assets/images/ceramin.svg";
import Electrolux from "@/assets/images/electrolux.svg";
import Bosch from "@/assets/images/bosch.svg";
import Oasis from "@/assets/images/oasis.svg";
import Kinplast from "@/assets/images/kinplast.svg";
import Ceresit from "@/assets/images/ceresit.svg";
import Bauproffe from "@/assets/images/bauproffe.svg";

// ✅ Массив брендов
const brands = [
  { id: 1, img: Ceramin, alt: "Ceramin" },
  { id: 2, img: Electrolux, alt: "Electrolux" },
  { id: 3, img: Bosch, alt: "Bosch" },
  { id: 4, img: Oasis, alt: "Oasis" },
  { id: 5, img: Kinplast, alt: "Kinplast" },
  { id: 6, img: Ceresit, alt: "Ceresit" },
  { id: 7, img: Electrolux, alt: "Electrolux" },
  { id: 8, img: Bauproffe, alt: "Bauproffe" },
];

export default function BrandsSlider() {
  return (
    <div className="brandSwipper relative">
      {/* Кнопки навигации */}
      <div className="brands-prev h-[30px] w-[30px] left-[-15px] md:h-[30px] md:w-[30px] md:left-[-15px] xl:h-[40px] xl:w-[40px] xl:left-[-20px]">
        <FiChevronLeft className="text-[#2C333D] text-2xl" />
      </div>
      <div className="brands-next h-[30px] w-[30px] right-[-15px] md:h-[30px] md:w-[30px] md:right-[-15px] xl:h-[40px] xl:w-[40px] xl:right-[-20px]">
        <FiChevronRight className="text-[#2C333D] text-2xl" />
      </div>

      <Swiper
        slidesPerView={2}
        spaceBetween={10}
        loop={true}
        navigation={{
          nextEl: ".brands-next",
          prevEl: ".brands-prev",
        }}
        breakpoints={{
          320: { slidesPerView: 2, spaceBetween: 10 },
          640: { slidesPerView: 3, spaceBetween: 20 },
          1024: { slidesPerView: 5, spaceBetween: 30 },
          1280: { slidesPerView: 7, spaceBetween: 30 },
        }}
        modules={[Navigation]}
        className="mySwiper"
      >
        {brands.map((brand) => (
          <SwiperSlide key={brand.id}>
            <div className="brand-slide">
              <img src={brand.img} alt={brand.alt} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
