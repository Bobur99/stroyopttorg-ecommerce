import newsImg1 from "@/assets/images/newsImg1.svg";
import newsImg2 from "@/assets/images/newsImg2.svg";
import newsImg3 from "@/assets/images/newsImg3.svg";
import newsImg4 from "@/assets/images/newsImg4.svg";
import "./LastNews.css";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

const newsData = [
  {
    id: 1,
    image: newsImg1,
    title: "Масштабное обновление каталога инструментов",
    text: "С радостью сообщаем вам о крупном пополнении нашего каталога инструментов.",
    date: "5 Августа 2023",
  },
  {
    id: 2,
    image: newsImg2,
    title: "Новая коллекция электроинструментов",
    text: "В продаже появились самые современные модели для профессионалов и любителей.",
    date: "12 Августа 2023",
  },
  {
    id: 3,
    image: newsImg3,
    title: "Снижение цен на популярные товары",
    text: "Мы сделали скидки на лучшие позиции нашего каталога.",
    date: "20 Августа 2023",
  },
  {
    id: 4,
    image: newsImg4,
    title: "Запуск программы лояльности",
    text: "Теперь за каждую покупку вы получаете бонусные баллы.",
    date: "28 Августа 2023",
  },
];

function LastNews() {
  return (
    <div className="container py-[50px]">
      <div className="flex justify-between items-center mb-7">
        <h2 className="text-2xl md:text-3xl font-bold text-[#2C333D]">Последние новости</h2>
        <button className="py-4 px-5 font-medium text-[12px] md:text-[14px] text-[#117FE3] rounded-[6px] bg-[#F6F8FB]">
          Больше новостей
        </button>
      </div>
      <div className="hidden xl:grid md:grid-cols-2 xl:grid-cols-4 gap-5">
        {newsData.map((news) => (
          <div className="card-news h-[360px]">
            <div className="">
              <img className="" src={news.image} alt={news.title} />
            </div>
            <div className="news-content flex flex-col justify-between h-[134px] mt-4">
              <h5 className="font-medium text-[18px] text-[#2C333D]">
                {news.title}
              </h5>
              <p className="font-normal text-[16px] text-[#393939]">
                {news.text}
              </p>
              <p className="font-normal text-[13px] text-[#000000]">
                {news.date}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="NewsSwipper xl:hidden flex flex-col-reverse items-center h-[354px]">
        {/* Кнопки навигации */}
        <div className="flex">
          <div className="news-prev h-[40px] w-[40px] mr-[10px]">
            <FiChevronLeft className="text-[#2C333D] text-2xl" />
          </div>
          <div className="news-next h-[40px] w-[40px]">
            <FiChevronRight className="text-[#2C333D] text-2xl" />
          </div>
        </div>

        <Swiper
          slidesPerView={2}
          spaceBetween={30}
          loop={true}
          navigation={{
            nextEl: ".news-next",
            prevEl: ".news-prev",
          }}
          breakpoints={{
            360: { slidesPerView: 1.5, spaceBetween: 10 },
            640: { slidesPerView: 2, spaceBetween: 20 },
            768: { slidesPerView: 2.5, spaceBetween: 25 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
          {newsData.map((news) => (
            <SwiperSlide key={news.id}>
              <div className="card-news">
                <div className="mb-2.5">
                  <img className="" src={news.image} alt={news.title} />
                </div>
                <div className="news-content flex flex-col justify-between max-h-[129px] h-full">
                  <h5 className="font-medium text-[16px] text-[#2C333D] leading-[22px]">
                    {news.title}
                  </h5>
                  <p className="font-normal text-[14px] text-[#393939] leading-[19px]">
                    {news.text}
                  </p>
                  <p className="font-normal text-[13px] text-[#000000] leading-[12px]">
                    {news.date}
                  </p>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
}

export default LastNews;
