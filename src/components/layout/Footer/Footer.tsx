import FooterLogo from "@/assets/icons/logo.svg";
import { Link } from "react-router-dom";
import FooterEmailIcon from "@/assets/icons/footerEmailIcon.svg";
import {
  PaymentSvg1,
  PaymentSvg2,
  PaymentSvg3,
  PaymentSvg4,
  PaymentSvg5,
  PaymentSvg6,
} from "@/components/icons/icons";
import DevLogo from "@/assets/images/dev_logo.svg";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

function Footer() {
  return (
    <div className="bg-[#F3F4F5]">
      <div className="container pt-[40px] pb-[20px]">
        {/* <div className="footer-top mb-[41px] xl:mb-0 grid xl:grid-cols-[1fr_3fr] xl:gap-[150px] grid-cols-[1fr_1fr]">
          <div className="footer-logo flex items-center mb-5">
            <div>
              <img src={FooterLogo} alt="Footer logo" />
            </div>
            <p className="hidden lg:flex font-normal text-[13px] text-[#35383A] ml-[50px]">
              ООО «Стройоптторг»
            </p>
          </div>

            <ul className="grid xl:grid-cols-[1fr_1fr_2fr]">
              <li className="hidden xl:flex flex-1 items-center">
                <p className="flex items-center font-normal text-[13px] text-[#35383A]">
                  ИНН: 0901051787
                  <br />
                  КПП 090101001
                </p>
              </li>
              <li className=" flex-1 flex items-center font-medium text-[13px] text-[#35383A]">
                <div>
                  <span className="block">Email:</span>
                  <a
                    className="text-[#117FE3] font-medium text-[14px]"
                    href="mailto:info@stroiopttorg.ru"
                  >
                    info@stroiopttorg.ru
                  </a>
                </div>
              </li>
              <li className="xl:flex xl:justify-between leading-[18px]">
                <div className="mb-2.5 xl:mb-0">
                  <a
                    className="font-medium text-[21px] text-black "
                    href="tel:88004440065"
                  >
                    8 800 444 00 65
                  </a>
                  <br />
                  <span className="font-normal text-[13px] text-[#4E5760]">
                    Ежедневно, с 8:00 до 18:00
                  </span>
                </div>
                <div>
                  <button className="py-[16px] px-[47px] border-1 border-[#EE0906] rounded-[4px] font-bold text-[12px] text-[#474B4E] uppercase leading-[10px]">
                    Заказать звонок
                  </button>
                </div>
              </li>
            </ul>
        </div> */}
        <div className="footer-top mb-[41px] grid grid-rows-2 md:grid-rows-1 grid-cols-2 md:grid-cols-[1fr_1fr_1fr_1fr] xl:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-[20px] md:gap-[50px] ">
          {/* Лого */}
          <div className="footer-logo flex items-center">
            <div className="flex items-center">
              <img className="" src={FooterLogo} alt="Footer logo" />
            </div>
            <p className="hidden lg:flex font-normal text-[13px] text-[#35383A] ml-[50px]">
              ООО «Стройоптторг»
            </p>
          </div>

          {/* Контакты */}
            {/* ИНН (только на xl) */}
            <div className="hidden xl:flex items-center font-normal text-[13px] text-[#35383A]">
              <p>
                ИНН: 0901051787 <br />
                КПП 090101001
              </p>
            </div>

            {/* Email */}
            <div className="flex items-center font-medium text-[13px] text-[#35383A]">
              <div>
                <span className="block">Email:</span>
                <a
                  className="text-[#117FE3] font-medium text-[14px]"
                  href="mailto:info@stroiopttorg.ru"
                >
                  info@stroiopttorg.ru
                </a>
              </div>
            </div>

            {/* Телефон + кнопка */}
              <div className="lg:mr-8">
                <a
                  className="font-medium text-[16px] text-black"
                  href="tel:88004440065"
                >
                  8 800 444 00 65
                </a>
                <br />
                <span className="font-normal md:text-[10px] xl:text-[13px] text-[#4E5760]">
                  Ежедневно, с 8:00 до 18:00
                </span>
              </div>
              <div className="flex items-center">
                <button className="py-[16px] px-[15px] xl:px-[40px] border border-[#EE0906] rounded-[4px] font-bold text-[12px] md:text-[10px] xl:text-[12px] text-[#474B4E] uppercase leading-[10px]">
                  Заказать звонок
                </button>
            </div>
        </div>

        <div className="footer-mid hidden md:grid xl:grid-cols-[1fr_2fr] py-[41px] border-y border-gray-300">
          <div className="left-part">
            <h5 className="font-medium text-[18px] text-[#333436] mb-[25px]">
              Информация
            </h5>
            <div className="grid grid-cols-2">
              <ul className="font-normal text-[16px] text-[#404244]">
                <li className="mb-[20px]">
                  <Link to="/">О компании</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Оплата</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Доставка</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Возврат</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Отзывы</Link>
                </li>
              </ul>
              <ul className="font-normal text-[16px] text-[#404244]">
                <li className="mb-[20px]">
                  <Link to="/">Вопрос-ответ</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Новости</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Контакты</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Вход \ Регистрация</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Все акции</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="right-part">
            <h5 className="font-medium text-[18px] text-[#333436] mb-[30px]">
              Каталог
            </h5>
            <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-[100px]">
              <ul className="font-normal text-[16px] text-[#404244]">
                <li className="mb-[20px] whitespace-nowrap">
                  <Link to="/">Общестроительные материалы</Link>
                </li>
                <li className="mb-[20px] whitespace-nowrap">
                  <Link to="/">Все для сауны и бани</Link>
                </li>
                <li className="mb-[20px] whitespace-nowrap">
                  <Link to="/">Инструмент</Link>
                </li>
                <li className="mb-[20px] whitespace-nowrap">
                  <Link to="/">Отделочные материалы</Link>
                </li>
                <li className="mb-[20px] whitespace-nowrap">
                  <Link to="/">Товары для дома, сада и огорода</Link>
                </li>
              </ul>

              <ul className="font-normal text-[16px] text-[#404244] w-[283px]">
                <li className="mb-[20px]">
                  <Link to="/">Электротовары</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Сантехника</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Столярные изделия</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">
                    Спецодежда и средства индивидуальной пожарной защиты
                  </Link>
                </li>
              </ul>

              <ul className=" font-normal text-[16px] text-[#404244]">
                <li className="mb-[20px]">
                  <Link to="/">Водо-газоснабжение, отопление, вентиляция</Link>
                </li>
                <li className="mb-[20px]">
                  <Link to="/">Метизные, такелажные и скобяные изделия</Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* footer-mid mobile version start */}
        <div className="md:hidden">
          <Accordion
            className="border-y-1 border-y-gray-300"
            type="single"
            collapsible
          >
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-[17px] font-medium text-[#333436]">Информация</AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[15px] font-normal text-[#404244]">
                  <Link to="">О компании</Link>
                  <Link to="">Оплата</Link>
                  <Link to="">Доставка</Link>
                  <Link to="">Возврат</Link>
                  <Link to="">Отзывы</Link>
                  <Link to="">Вопрос-ответ</Link>
                  <Link to="">Новости</Link>
                  <Link to="">Контакты</Link>
                  <Link to="">Вход \ Регистрация</Link>
                  <Link to="">Все акции</Link>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
          <Accordion
            className="border-b-1 border-y-gray-300"
            type="single"
            collapsible
          >
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-[17px] font-medium text-[#333436]">Каталог</AccordionTrigger>
              <AccordionContent>
                <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-[15px] font-normal text-[#404244]">
                  <Link to="/">Общестроительные материалы</Link>
                  <Link to="/">Все для сауны и бани</Link>
                  <Link to="/">Инструмент</Link>
                  <Link to="/">Отделочные материалы</Link>
                  <Link to="/">Товары для дома, сада и огорода</Link>
                  <Link to="/">Электротовары</Link>
                  <Link to="/">Сантехника</Link>
                  <Link to="/">Столярные изделия</Link>
                  <Link to="/">
                    Спецодежда и средства индивидуальной пожарной защиты
                  </Link>
                  <Link to="/">Водо-газоснабжение, отопление, вентиляция</Link>
                  <Link to="/">Метизные, такелажные и скобяные изделия</Link>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
        {/* footer-mid mobile version end */}

        <div className="payment-block xl:flex justify-between items-center py-[38px] border-b-1 border-gray-300">
          <div className="flex justify-between max-w-[743px] w-full">
            <p className="leading-[18px] font-normal text-[14px] text-[#979DA3] hidden lg:flex">
              Мы принимаем
              <br />к оплате:
            </p>
            <ul className="flex justify-between items-center mb-[20px] max-w-[540px] w-full text-[#979DA3]">
              <li>
                <Link to={""}>{PaymentSvg1}</Link>
              </li>
              <li>
                <Link to={""}>{PaymentSvg2}</Link>
              </li>
              <li>
                <Link to={""}>{PaymentSvg3}</Link>
              </li>
              <li>
                <Link to={""}>{PaymentSvg4}</Link>
              </li>
              <li>
                <Link to={""}>{PaymentSvg5}</Link>
              </li>
              <li>
                <Link to={""}>{PaymentSvg6}</Link>
              </li>
            </ul>
          </div>

          <div className="flex justify-between ">
            <p className="flex items-center mr-[36px] leading-[20px] text-[#4C5054]">
              Подпишитесь на рассылку
              <br />и будьте в курсе!
            </p>
            <div className="flex items-center pr-[20px] bg-white w-[429px] rounded-[8px]">
              <input
                className="py-[15px] pl-[20px] pr-[20px] border-0 focus:outline-0 w-[95%]"
                type="email"
                name=""
                id=""
                placeholder="Email"
              />
              <button>
                <img src={FooterEmailIcon} alt="FooterEmailIcon" />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom grid grid-cols-1 lg:grid-cols-[1fr_1fr] mt-[20px]">
          <p className="font-normal text-[14px] text-[#81868B] leading-[23px]">
            © 2003-2023 Интернет-магазин ООО «Стройоптторг» р/с
            40702810360000102415
            <br />в Ставропольское отделение №5230 ПАО Сбербанк, БИК 040702615
          </p>

          <div className="w-full lg:w-auto mt-2.5 lg:mt-0 flex  justify-between">
            <div className="pointer">
              <Link to={""}>
                <img src={DevLogo} alt="dev-logo" />
              </Link>
            </div>

            <Link
              className="font-normal text-[14px] text-[#444648] underline"
              to={""}
            >
              Политика конфиденциальности
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;


