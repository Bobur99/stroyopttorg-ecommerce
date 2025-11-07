import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import Location from "./components/Location"
import Phones from "./components/Phones"
import ContactForm from "./components/ContactForm"
export default function Contacts() {
    return (
        <div className="">
            <div className="container w-full flex flex-col py-[18px] px-2 sm:px-4">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink className="text-[#2C333D] font-normal text-[13px] leading-[20px]" href="/">
                            Стройоптторг
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink className="font-normal text-[13px] leading-[20px]" href="/contacts">Контакты</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                </BreadcrumbList>
            </Breadcrumb>
            <h1 className="font-bold text-[32px] sm:text-[30px] font-bold  md:text-[48px] leading-[54px] text-[#2C333D] my-[20px]">
                Контакты
            </h1>
            <Location />
            <div className=" mt-[269px] sm:my-[50px]   flex flex-col lg:flex-row justify-between gap-[30px]">
                <Phones />

                <div className="w-full   lg:max-w-[321px] bg-[#F7F9FC] flex justify-center">
                    <div className="my-[30px] p-[20px] mx-[20px] w-full">
                        <h3 className="font-medium text-[16px] leading-[21px] text-[#2B2E31]">
                            Реквизиты:
                        </h3>
                        <p className="font-normal   w-full sm:w-[328px] text-[12px] leading-[21px] text-[#2C2F33] ">
                            ОБЩЕСТВО С ОГРАНИЧЕННОЙ
                            ОТВЕТСТВЕННОСТЬЮ "СТРОЙОПТТОРГ" ИНН
                            0901051787 КПП 090101001
                            369000, Карачаево-Черкесская республика,
                            город Черкесск, Октябрьская улица, 30
                            р/с 40702810360000102415 в Ставропольское
                            отделение №5230 ПАО Сбербанк, БИК
                            040702615
                        </p>
                    </div>
                </div>
            </div>

            <div className="flex flex-col mb-[80px]  !gap-[25px]">
                <h3 className="font-medium text-[20px] leading-[26px] text-[#000000]">
                    Работаем по регионам:
                </h3>

                <div
                    className="grid grid-cols-1 min-[450px]:grid-cols-2 min-[800px]:grid-cols-3 min-[1300px]:grid-cols-6 gap-[30px] justify-items-center">
                    {[
                        "Москва",
                        "Ставрополь",
                        "Краснодар",
                        "Грозный",
                        "Ростов-на-Дону",
                        "Самара",
                    ].map((city, i) => (
                        <div
                            key={i}
                            className=" flex flex-col  w-[210px]  gap-[7px] mx-auto sm:mx-0  border-r border-[#E5E9ED] last:border-none max-[600px]:border-none">
                            <h3 className="font-normal text-[15px] leading-[21px] text-[#494D52] text-left">
                                {city}
                            </h3>
                            <p className="font-medium text-[18px] leading-[21px] text-[#2F3134] text-left">
                                +7 (800) 444-00-65
                            </p>
                            <a
                                className="font-normal text-[15px] leading-[21px] text-[#186FD4] underline text-left"
                                href="mailto:info@stroiopttorg.ru">
                                info@stroiopttorg.ru
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        <div className="bg-[#F9FAFB]">
                <ContactForm />
            </div>
        </div>
        
    )
}
