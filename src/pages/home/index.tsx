import Slider from "./components/Slider/Slider";
import PaymentCardIcon from "../../assets/icons/paymentCardIcon.svg";
import CatalogIcon from "../../assets/icons/catalogIcon.svg";
import BoxIcon from "../../assets/icons/boxIcon.svg";
import DiscountIcon from "../../assets/icons/discountIcon.svg";
import CatalogCard from "./components/CatalogCard/CatalogCard";
import Plumbing from "../../assets/images/plumbing.svg";
import Finishing from "../../assets/images/finishing.svg";
import Electric from "../../assets/images/electrical.svg";
import Tools from "../../assets/images/tools.svg";
import Carpentry from "../../assets/images/carpentry.svg";
import Building from "../../assets/images/building-materials.svg";
import Sauna from "../../assets/images/sauna-bath.svg";
import AllCatalogArrowIcon from "../../assets/images/allCatalogArrowIcon.svg";
import Discounts from "./components/Discounts/Discounts";
import DiscountImg1 from "../../assets/images/discount-1.svg";
import DiscountImg2 from "../../assets/images/discount-2.svg";
import DiscountImg3 from "../../assets/images/discount-3.svg";
import DiscountImg4 from "../../assets/images/discount-4.svg";
import Bestsellers from "./components/Bestsellers/Bestsellers";
import BrandsSlider from "./components/BrandsSlider/BrandsSlider";
import Bestoffers from "./components/Bestoffers/Bestoffers";
import AboutCompanyImg from "@/assets/images/about_company.svg";
import BannerButtonLink from "@/components/ui/BannerButtonLink";
import LastNews from "./components/LastNews/LastNews";
import type { CatalogItem, DiscountItem } from "@/types/home";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode } from "swiper/modules";

const infoBlockOptions = [
  { icon: PaymentCardIcon, text: "Оплата любым удобным способом" },
  { icon: CatalogIcon, text: "Большой выбор товаров в каталоге" },
  { icon: BoxIcon, text: "Осуществляем быструю доставку" },
  { icon: DiscountIcon, text: "Делаем скидки на крупные покупки" },
];

const catalogItems: CatalogItem[] = [
  { icon: Plumbing, title: "Сантехника" },
  { icon: Finishing, title: "Отделочные материалы" },
  { icon: Electric, title: "Электротовары" },
  { icon: Tools, title: "Инструменты" },
  { icon: Carpentry, title: "Столярные изделия" },
  { icon: Building, title: "Общестроительные материалы" },
  { icon: Sauna, title: "Все для сауны и бани" },
  { icon: AllCatalogArrowIcon, title: "Перейти в каталог", isSpecial: true },
];

const DiscountItems: DiscountItem[] = [
  { img: DiscountImg1, title: "Метизные изделия", value: 15 },
  { img: DiscountImg2, title: "Лакокрасочные материалы", value: 30 },
  { img: DiscountImg3, title: "Напольные покрытия", value: 25 },
  { img: DiscountImg4, title: "Все для отоплления", value: 30 },
];

function Home() {
  return (
    <div>
      <div className="container max-w-[1620]">
        <div className="relative">
          <Slider />
        </div>

        <div className="info__block py-[50px] grid grid-cols-2 md:grid-cols-4 gap-6 justify-items-center items-center">
          {infoBlockOptions.map((item, i) => (
            <div key={i} className="flex items-center text-[14px]">
              <img className="mr-[4px]" src={item.icon} alt={`${item.icon}`} />
              <p>{item.text}</p>
            </div>
          ))}
        </div>
        {/* catalog card block start */}
        <div className="md:hidden xl:flex catalog-cards-block mb-12 flex justify-center flex-wrap xl:flex-nowrap gap-5">
          {catalogItems.map((item, i) => (
            <CatalogCard key={i} item={item} />
          ))}
        </div>

        {/* ************************************************ */}

        <div className="hidden md:flex xl:hidden mb-[48px] catalogCard-slider">
          <Swiper
            slidesPerView={4.5}
            spaceBetween={20}
            freeMode={true}
            // pagination={{
            //   clickable: true,
            // }}
            modules={[FreeMode]}
            className="mySwiper"
          >
            {/* {catalogItems.map((item, i) => (
            <CatalogCard key={i} item={item} />
          ))} */}
            {catalogItems.map((item, i) => (
              <SwiperSlide key={i} className="flex flex-col justify-center items-center rounded-2xl w-[185px] h-[197px] bg-gray-100" >
                <CatalogCard item={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* catalog card block end */}

        <div className="mb-[90px] grid lg:grid-cols-4 gap-5">
          {DiscountItems.map((item, i) => (
            <Discounts key={i} item={item} />
          ))}
        </div>

        <div>
          <Bestsellers />
        </div>
      </div>
      <div className="popular-brands_block py-[50px] bg-[#F9FAFB] mb-[90px]">
        <div className="container max-w-[1620]">
          <h2 className="text-3xl font-bold mb-[40px] text-[#2C333D]">
            Популярные бренды
          </h2>
          <BrandsSlider />
        </div>
      </div>
      <div className="container max-w-[1620]">
        <Bestoffers />
      </div>
      <div
        className=""
        style={{ backgroundImage: `url(${AboutCompanyImg})` }}
      >
        <div className="container py-[73px]">
          <div className="about-company-content max-w-[830px] flex flex-col justify-between h-[645px] md:h-[420px]">
            <h2 className="text-3xl font-bold text-[#2C333D]">
              О нашем магазине
            </h2>
            <p className="font-normal text-[15px] text-[#2C333D]">
              Цель и главная задача компании- создать сервис, который не
              ограничится продажей строительных и отделочных материалов, а будет
              решать задачи и трудности, с которыми сталкиваются люди во время
              ремонта.
            </p>
            <ul className="grid grid-cols-2 gap-5 md:grid-cols-4 md:gap-[62px] my-5 md:my-0">
              <li>
                <span className="font-medium text-2xl text-[#117FE3]">
                  17 805,3 м²
                </span>{" "}
                <p className="font-normal text-[15px] text-[#2C333D]">
                  торговых и складских помещений
                </p>
              </li>
              <li>
                <span className="font-medium text-2xl text-[#117FE3]">
                  50 000+
                </span>
                <p className="font-normal text-[15px] text-[#2C333D]">
                  наименований <br /> товара
                </p>
              </li>
              <li>
                <span className="font-medium text-2xl text-[#117FE3]">
                  2 500+
                </span>
                <p className="font-normal text-[15px] text-[#2C333D]">
                  постоянных <br /> клиентов
                </p>
              </li>
              <li>
                <span className="font-medium text-2xl text-[#117FE3]">440</span>
                <p className="font-normal text-[15px] text-[#2C333D]">
                  опытных <br /> сотрудников
                </p>
              </li>
            </ul>
            <p className="font-normal text-[15px] text-[#2C333D]">
              Уже второе десятилетие мы готовы воплотить в реальность Вашу мечту
              о красивом, комфортабельном доме, благоустроенном современном
              офисе, уютной теплой даче, помочь реализовать любые строительные и
              дизайнерские фантазии и с минимальными затратами времени и
              денежных средств.
            </p>
            <BannerButtonLink>Подробнее о компании</BannerButtonLink>
          </div>
        </div>
      </div>
      <LastNews />
    </div>
  );
}

export default Home;
