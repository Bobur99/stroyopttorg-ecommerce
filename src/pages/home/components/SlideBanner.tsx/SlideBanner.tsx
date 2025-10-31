import BannerButtonLink from "../../../../components/ui/BannerButtonLink";

function SlideBanner() {
  return (
    <div className="max-h-[261px] max-w-[524px] h-full flex flex-col md:justify-between items-center md:items-start">
      <h2 className="text-center text-[30px] md:text-5xl font-bold font-display md:text-left text-[#2C333D] mb-3 md:mb-0 leading-[33px] md:leading-[54px]">
        Электроинструмент для любых нужд
      </h2>
      <p className="hidden md:block text-left text-[18px] text-[#2C333D]">
        У нас обновился ассортимент сантехники, мебели для ванной комнаты, а так
        же других сопутствующих товаров.
      </p>
      <BannerButtonLink>Перейти к товарам</BannerButtonLink>
    </div>
  );
}

export default SlideBanner;
