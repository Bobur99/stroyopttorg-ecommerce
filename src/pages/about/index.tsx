import "./index.css";
import PaymentCardIcon from "../../assets/icons/paymentCardIcon.svg";
import CatalogIcon from "../../assets/icons/catalogIcon.svg";
import BoxIcon from "../../assets/icons/boxIcon.svg";
import DiscountIcon from "../../assets/icons/discountIcon.svg";
import LastNews from "../home/components/LastNews/LastNews";

const whyUsOption = [
  {
    icon: PaymentCardIcon,
    alt: "PaymentCardIcon",
    title: "Оплата любым удобным способом",
    text: "Выбирайте любой способ оплаты для максимального комфорта при покупках у нас.",
  },
  {
    icon: CatalogIcon,
    alt: "CatalogIcon",
    title: "Большой выбор товаров в каталоге",
    text: "Наш каталог насыщен разнообразными товарами, чтобы удовлетворить ваши потребности.",
  },
  {
    icon: BoxIcon,
    alt: "BoxIcon",
    title: "Осуществляем быструю доставку",
    text: "Мы оперативно доставим ваш заказ, чтобы вы могли насладиться покупкой как можно скорее.",
  },
  {
    icon: DiscountIcon,
    alt: "DiscountIcon",
    title: "Делаем скидки на крупные покупки",
    text: "Наша система скидок работает для вашей выгоды, чем больше купили - больше сэкономили.",
  },
];

const timelineData = [
  {
    year: 2003,
    description:
      "Компания ООО «Стройоптторг» была зарегистрирована в реестре и получила свидетельство о регистрации 1 октября 2003 года.",
    list: [
      {
        text: "Общая площадь земельного участка составляла",
        bold: "10 000 м²",
      },
      { text: "Площадь складских помещений", bold: "850 м²" },
      { text: "Численность сотрудников", bold: "10 человек" },
    ],
  },
  {
    year: 2008,
    description:
      "С годами компания динамично росла и развивалась и уже к 2008 г. мы достигли более высоких результатов:",
    list: [
      { text: "Общая площадь базы составила", bold: "58 000 м²" },
      { text: "Площадь складских помещений", bold: "5 200 м²" },
      { text: "Численность коллектива возросла до", bold: "300 человек" },
    ],
  },
  {
    year: 2018,
    description:
      "К своему 15-ти летнему юбилею компания расширила торговые площади до 17 805.3 м²",
    list: [
      { text: "Торговый центр №1", bold: "5 545 м²" },
      { text: "Торговый центр №2", bold: "3 951,2 м²" },
      { text: "Складские помещения", bold: "8 308,6 м²" },
    ],
  },
];

function About() {
  return (
    <div className="aboutPage">
      <div className="aboutPage-banner">
        <div className="container pt-[18px] pb-[52px]">
          <div className="aboutPage-wrapper">
            <p className="font-normal text-[15px] text-[#2c333d]">
              Стройоптторг <span className="text-[#91969D]">/ О компании</span>
            </p>
            <div className="aboutPage-banner--content max-w-[900px]">
              <h1 className="text-[48px] font-bold text-[#2C333D]">
                О компании
              </h1>

              <h4 className="font-medium text-[18px] text-[#2C333D] mb-5">
                «Стройоптторг» - крупнейшая оптово-розничная компания по продаже
                строительных и отделочных материалов.
              </h4>
              <p>
                Уже второе десятилетие мы готовы воплотить в реальность Вашу
                мечту о красивом, комфортабельном доме, благоустроенном
                современном офисе, уютной теплой даче, помочь реализовать любые
                строительные и дизайнерские фантазии и с минимальными затратами
                времени и денежных средств.
              </p>

              <p>
                Вы всегда можете прийти к нам, пройтись по нашим складским и
                торговым площадям, оценить, как мы храним, принимаем и продаем
                товары. Пообщаться с продавцами-консультантами, получить
                консультацию по товарам у менеджеров.
              </p>

              <p>
                Вы также можете всегда пожаловаться нам, спросить совета или
                вернуть не понравившийся товар. Если же Вам что- то не
                понравилось, и Вы остались недовольны нашим сервисом - не
                стесняйтесь сообщать нам об этом. Только так мы сможем понять,
                что делаем что-то не так. И только так мы сможем стать еще
                лучше!
              </p>

              <p className="md:w-[55%] xl:w-[100%] ">
                Все товары, представленные на сайте, гарантированно есть в
                наличии.
              </p>

              <p className="md:w-[55%] xl:w-[100%]">
                Помимо материалов, мы предлагаем своим клиентам самый большой
                набор услуг, которые позволяют значительно упростить процесс
                строительства и ремонта и сделать его легким и комфортным.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mt-[80px]">
        <div className="whyUs-wrapper grid md:grid-cols-2 xl:grid-cols-4 gap-[97px]">
          {whyUsOption.map((item, i) => (
            <div className="whyUs-card flex" key={i}>
              <div className="mr-[18px]">
                <img src={item.icon} alt={item.alt} width={52} height={52} />
              </div>
              <div>
                <h5 className="font-medium text-[20px] text-[#3B3C3F]">
                  {item.title}
                </h5>
                <p className="font-normal text-[15px] text-[#6B6C72]">
                  {item.text}
                </p>
              </div>
            </div>
          ))}
        </div>

        <h2 className="text-[#2C333D] mt-[70px] mb-[50px] font-bold text-[33px]">
          История ООО “Стройоптторг”
        </h2>
        <div className="infoAboutCompany grid grid-cols-1 xl:grid-cols-2 items-stretch gap-[40px]">
          {timelineData.map((item, i) => (
            <div
              key={i}
              className="relative max-w-[790px] w-full h-full mt-10 flex flex-col"
            >
              <div className="xl:h-[242px] border border-[#E5E7EB] rounded-md p-6 bg-white">
                <p className="text-[#2C333D] mb-4 font-medium text-[20px]">
                  {item.description}
                </p>

                <ul className="space-y-2">
                  {item.list.map((line, idx) => (
                    <li
                      key={idx}
                      className="text-[#1F2937] flex items-start gap-2"
                    >
                      <span className="text-red-500 text-[20px] leading-none">
                        •
                      </span>
                      <span>
                        {line.text} <strong>{line.bold}</strong>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Год поверх рамки */}
              <span className="absolute -top-4 left-6 bg-white px-2 text-[#2563EB] text-[24px] font-semibold">
                {item.year}
              </span>
            </div>
          ))}

          <div className="relative w-full  mt-10">
            <div className="watermark max-w-[790px] w-full xl:h-[242px] border border-[#E5E7EB] rounded-md p-6 bg-white flex justify-center">
             <div className="">
              <h5 className="text-center font-medium text-[28px] leading-[26px] text-[#186FD4] mb-5">Сегодня</h5>
              <div className="flex justify-between gap-4 mb-6">
                <div><span className="font-bold text-[24px] text-[#186FD4]">17 805,3 м²</span> <p className="text-[15px] text-[#2C333D]">- торговых и складских помещений</p></div>
                <div><span className="font-bold text-[24px] text-[#186FD4]">50 000+</span> <p className="text-[15px] text-[#2C333D]">- наименований товаров</p></div>
              </div>

               <div className="flex justify-between gap-4">
                <div><span className="font-bold text-[24px] text-[#186FD4]">2 500+</span> <p className="text-[15px] text-[#2C333D]">- постоянных клиентов</p></div>
                <div><span className="font-bold text-[24px] text-[#186FD4]">440</span> <p className="text-[15px] text-[#2C333D]">- опытных сотрудников</p></div>
              </div>
             </div>

            </div>
          </div>
          
        </div>
      </div>

      <LastNews />
    </div>
  );
}

export default About;
