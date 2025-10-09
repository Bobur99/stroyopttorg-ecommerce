import BannerButtonLink from "../../../../components/ui/BannerButtonLink";

function SlideBanner() {
  return (
    <div className="max-h-[261px] max-w-[524px] h-full flex flex-col justify-between">
      <h2 className=" text-5xl font-bold font-display text-left text-[#2C333D]">
        Электроинструмент для любых нужд
      </h2>
      <p className="text-left text-[18px] text-[#2C333D]">
        У нас обновился ассортимент сантехники, мебели для ванной комнаты, а так
        же других сопутствующих товаров.
      </p>
      <BannerButtonLink>Перейти к товарам</BannerButtonLink>
    </div>
  );
}

export default SlideBanner;
