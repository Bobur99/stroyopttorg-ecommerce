
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import './comment.scss'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"
export default function Comment() {
    return (
        // <div className="container mt-[18px]">
        //     <Breadcrumb>
        //         <BreadcrumbList>
        //             <BreadcrumbItem>
        //                 <BreadcrumbLink className="text-[#2C333D]" href="/comment">Стройоптторг</BreadcrumbLink>
        //             </BreadcrumbItem>
        //             <BreadcrumbSeparator />
        //             <BreadcrumbItem>
        //                 <BreadcrumbLink href="/">Вопрос-ответ</BreadcrumbLink>
        //             </BreadcrumbItem>
        //             <BreadcrumbSeparator />
        //         </BreadcrumbList>
        //     </Breadcrumb>
        //     <h1 className=" font-bold text-[48px] leading-[54px] text-[#2C333D] my-[20px]">Вопрос-ответ</h1>
        //     <div className="flex justify-between">
        //         <Accordion type="single" collapsible className="mb-[419px] max-w-[1150px]">
        //             <AccordionItem value="item-1">
        //                 <AccordionTrigger className="sm:w-1/2 font-medium text-[18px] leading-[27px] text-[#2C333D]  w-[1269px] ">Могу ли я сделать возврат материалов, не использованных в процессе строительства?</AccordionTrigger>
        //                 <AccordionContent className="sm:w-1/2  ">
        //                     <div className="font-normal text-[16px] leading-[27px] text-[#64676A] w-[1269px] flex justify-between"> Система кредитования и рассрочки действует в организации при обращении к кредитным специалистам, которые оформят вам договор по предложенным кредитным продуктам от банка, в который будет подана заявка.</div>

        //                 </AccordionContent>
        //             </AccordionItem>
        //             <AccordionItem value="item-2">
        //                 <AccordionTrigger className=" font-medium text-[18px] leading-[27px] text-[#2C333D]  w-[1269px] ">Входит ли в стоимость доставки разгрузка машины?</AccordionTrigger>
        //                 <AccordionContent className="  ">
        //                     <div className="font-normal text-[16px] leading-[27px] text-[#64676A] w-[1269px] flex justify-between"> Система кредитования и рассрочки действует в организации при обращении к кредитным специалистам, которые оформят вам договор по предложенным кредитным продуктам от банка, в который будет подана заявка.</div>

        //                 </AccordionContent>
        //             </AccordionItem>
        //             <AccordionItem value="item-3">
        //                 <AccordionTrigger className=" font-medium text-[18px] leading-[27px] text-[#2C333D]  w-[1269px] ">Продаются ли у вас в магазине товары под заказ, которые можно купить только по предоплате?</AccordionTrigger>
        //                 <AccordionContent className="  ">
        //                     <div className="font-normal text-[16px] leading-[27px] text-[#64676A] w-[1269px] flex justify-between"> Система кредитования и рассрочки действует в организации при обращении к кредитным специалистам, которые оформят вам договор по предложенным кредитным продуктам от банка, в который будет подана заявка.</div>

        //                 </AccordionContent>
        //             </AccordionItem>
        //             <AccordionItem value="item-4">
        //                 <AccordionTrigger className=" font-medium text-[18px] leading-[27px] text-[#2C333D]  w-[1269px] ">Какая минимальная сумма заказа?</AccordionTrigger>
        //                 <AccordionContent className="  ">
        //                     <div className="font-normal text-[16px] leading-[27px] text-[#64676A] w-[1269px] flex justify-between"> Система кредитования и рассрочки действует в организации при обращении к кредитным специалистам, которые оформят вам договор по предложенным кредитным продуктам от банка, в который будет подана заявка.</div>

        //                 </AccordionContent>
        //             </AccordionItem>
        //             <AccordionItem value="item-5">
        //                 <AccordionTrigger className=" font-medium text-[18px] leading-[27px] text-[#2C333D]  w-[1269px] ">Есть ли у вас бесплатная доставка?</AccordionTrigger>
        //                 <AccordionContent className="  ">
        //                     <div className="font-normal text-[16px] leading-[27px] text-[#64676A] w-[1269px] flex justify-between"> Система кредитования и рассрочки действует в организации при обращении к кредитным специалистам, которые оформят вам договор по предложенным кредитным продуктам от банка, в который будет подана заявка.</div>

        //                 </AccordionContent>
        //             </AccordionItem>
        //             <AccordionItem value="item-6">
        //                 <AccordionTrigger className=" font-medium text-[18px] leading-[27px] text-[#2C333D]  w-[1269px] ">Есть ли возможность оформить рассрочку или кредит при покупке? Если есть, то какие условия?</AccordionTrigger>
        //                 <AccordionContent className="  ">
        //                     <div className="font-normal text-[16px] leading-[27px] text-[#64676A] w-[1269px] flex justify-between"> Система кредитования и рассрочки действует в организации при обращении к кредитным специалистам, которые оформят вам договор по предложенным кредитным продуктам от банка, в который будет подана заявка.</div>

        //                 </AccordionContent>
        //             </AccordionItem>
        //             <AccordionItem value="item-7">
        //                 <AccordionTrigger className=" font-medium text-[18px] leading-[27px] text-[#2C333D]  w-[1269px] ">Возможно ли проверить инструмент или технику перед покупкой?</AccordionTrigger>
        //                 <AccordionContent className="  ">
        //                     <div className="font-normal text-[16px] leading-[27px] text-[#64676A] w-[1269px] flex justify-between"> Система кредитования и рассрочки действует в организации при обращении к кредитным специалистам, которые оформят вам договор по предложенным кредитным продуктам от банка, в который будет подана заявка.</div>

        //                 </AccordionContent>
        //             </AccordionItem>
        //             <AccordionItem value="item-8">
        //                 <AccordionTrigger className=" font-medium text-[18px] leading-[27px] text-[#2C333D]  w-[1269px] ">Какие дополнительные услуги есть у вас?</AccordionTrigger>
        //                 <AccordionContent className="  ">
        //                     <div className="font-normal text-[16px] leading-[27px] text-[#64676A] w-[1269px] flex justify-between"> Система кредитования и рассрочки действует в организации при обращении к кредитным специалистам, которые оформят вам договор по предложенным кредитным продуктам от банка, в который будет подана заявка.</div>

        //                 </AccordionContent>
        //             </AccordionItem>
        //             <AccordionItem value="item-9">
        //                 <AccordionTrigger className=" font-medium text-[18px] leading-[27px] text-[#2C333D]  w-[1269px] ">Как часто у вас проходят акции?</AccordionTrigger>
        //                 <AccordionContent className="  ">
        //                     <div className="font-normal text-[16px] leading-[27px] text-[#64676A] w-[1269px] flex justify-between"> Система кредитования и рассрочки действует в организации при обращении к кредитным специалистам, которые оформят вам договор по предложенным кредитным продуктам от банка, в который будет подана заявка.</div>

        //                 </AccordionContent>
        //             </AccordionItem>


        //         </Accordion>
        //         <div className=" big-box mb-[110px] ">
        //             <div className="background1 ">
        //                 <div className=" mt-[113px] ml-[25px] ">
        //                     <h2 className=" font-medium text-[22px] mb-[6px] leading-[26px] text-[#2C333D]">Все для <br /> отоплления</h2>
        //                     <button className="px-[6px] py-[8px] bg-[#011120] text-[#FFFFFF] font-bold text-[14px] leading-[19px] rounded-[6px] border-none">до -30%</button>
        //                 </div>
        //             </div>
        //             <div className="background2">
        //                 <div className=" mt-[113px] ml-[25px] ">
        //                     <h2 className=" font-medium text-[22px] mb-[6px] leading-[26px] text-[#2C333D]">Лакокрасочные <br /> материалы</h2>
        //                     <button className="px-[6px] py-[8px] bg-[#011120] text-[#FFFFFF] font-bold text-[14px] leading-[19px] rounded-[6px] border-none">до -30%</button>
        //                 </div>
        //             </div>
        //             <div className="">
        //                 <div className="flex flex-col text-center items-center w-[331px] h-[373px] bg-[#F9FAFB] rounded-[8px] gap-[13px] mt-[30px] ">
        //                     <h2 className=" font-medium text-[18px]  leading-[26px] text-[#1D1D27] mt-[30px]  ">Подпишитесь на рассылку</h2>
        //                     <p className=" font-normal text-[14px] leading-[19px] text-[#6A6F75]">Регулярные скидки и спецпредложения, а так же новости компании.</p>
        //                     <input className=" bg-[#FFFFFF] w-[281px] h-[61px] px-[25px] border-[1px] outline-offset-0 border-[#EBEEF0] rounded-[7px]" placeholder="Email" type="mail" />
        //                     <button className="bg-[#186FD4] w-[281px] px-[63px] py-[21px] font-bold text-[13px] leading-[17px] text-[#FFFFFF] rounded-[8px] uppercase " >Подписаться</button>
        //                     <div className="flex text-left gap-[10px] mt-[30px]  ">
        //                         <input className="w-[26px] h-[26px] " type="checkbox" name="" id="" />
        //                         <p className=" font-normal text-[13px] leading-[21px] text-[#696D70]">Согласен с обработкой персональных <br /> данных в соответствии с политикой <br /> конфиденциальности</p>
        //                     </div>
        //                 </div>
        //             </div>
        //         </div>
        //     </div>
        // </div>
        <div className="container mt-[18px] px-2 sm:px-4">
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink className="text-[#2C333D] font-normal text-[13px] leading-[20px]" href="/comment">
                            Стройоптторг
                        </BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        <BreadcrumbLink className="font-normal text-[13px] leading-[20px]" href="/">Вопрос-ответ</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                </BreadcrumbList>
            </Breadcrumb>

            <h1 className="font-bold text-[32px] sm:text-[30px] font-bold  md:text-[48px] leading-[54px] text-[#2C333D] my-[20px]">
                Вопрос-ответ
            </h1>

            <div className="flex flex-col lg:flex-row justify-between gap-[30px]">
                {/* Accordion Section */}
                <Accordion
                    type="single"
                    collapsible
                    className="mb-[100px] lg:mb-[419px] w-full lg:max-w-[1150px]"
                >
                    {[
                        "Могу ли я сделать возврат  материалов, не использованных в процессе строительства?",
                        "Входит ли в стоимость доставки разгрузка машины?",
                        "Продаются ли у вас в магазине товары под заказ, которые можно купить только по предоплате?",
                        "Какая минимальная сумма заказа?",
                        "Есть ли у вас бесплатная доставка?",
                        "Есть ли возможность оформить рассрочку или кредит при покупке? Если есть, то какие условия?",
                        "Возможно ли проверить инструмент или технику перед покупкой?",
                        "Какие дополнительные услуги есть у вас?",
                        "Как часто у вас проходят акции?",
                    ].map((question, index) => (
                        <AccordionItem key={index} value={`item-${index + 1}`}>
                            <AccordionTrigger className="font-medium text-[16px] sm:text-[16px]  leading-[27px] text-[#2C333D] w-full">
                                {question}
                            </AccordionTrigger>
                            <AccordionContent>
                                <div className="font-normal text-[15px] sm:text-[16px] leading-[27px] text-[#64676A] w-full">
                                    Система кредитования и рассрочки действует в организации при обращении к кредитным
                                    специалистам, которые оформят вам договор по предложенным кредитным продуктам от банка,
                                    в который будет подана заявка.
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>

                {/* Right Sidebar Section */}
                <div className="big-box w-[610px] mb-[60px] lg:mb-[110px] lg:w-auto flex flex-col items-center gap-[20px]">
                    <div className="background1 !w-[500px]  sm:max-w-[594px]">
                        <div className="mt-[60px] sm:mt-[113px] ml-[25px]">
                            <h2 className="font-medium text-[20px] sm:text-[22px] mb-[6px] leading-[26px] text-[#2C333D]">
                                Все для <br /> отоплления
                            </h2>
                            <button className="px-[6px] py-[8px] bg-[#011120] text-[#FFFFFF] font-bold text-[14px] leading-[19px] rounded-[6px] border-none">
                                до -30%
                            </button>
                        </div>
                    </div>

                    <div className="background2 !w-[500px]   sm:max-w-[594px]">
                        <div className="mt-[60px] sm:mt-[113px] ml-[25px]">
                            <h2 className="font-medium text-[20px] sm:text-[22px] mb-[6px] leading-[26px] text-[#2C333D]">
                                Лакокрасочные <br /> материалы
                            </h2>
                            <button className="px-[6px] py-[8px] bg-[#011120] text-[#FFFFFF] font-bold text-[14px] leading-[19px] rounded-[6px] border-none">
                                до -30%
                            </button>
                        </div>
                    </div>

                    <div className="flex flex-col text-center items-center w-full max-w-[331px] h-auto sm:h-[373px] bg-[#F9FAFB] rounded-[8px] gap-[13px] mt-[30px] p-4 sm:p-0">
                        <h2 className="font-medium text-[18px] leading-[26px] text-[#1D1D27] mt-[10px] sm:mt-[30px]">
                            Подпишитесь на рассылку
                        </h2>
                        <p className="font-normal text-[14px] leading-[19px] text-[#6A6F75]">
                            Регулярные скидки и спецпредложения, а так же новости компании.
                        </p>
                        <input
                            className="bg-[#FFFFFF] w-full max-w-[281px] h-[50px] sm:h-[61px] px-[25px] border-[1px] outline-offset-0 border-[#EBEEF0] rounded-[7px]"
                            placeholder="Email"
                            type="mail"
                        />
                        <button className="bg-[#186FD4] w-full max-w-[281px] px-[63px] py-[15px] sm:py-[21px] font-bold text-[13px] leading-[17px] text-[#FFFFFF] rounded-[8px] uppercase">
                            Подписаться
                        </button>
                        <div className="flex flex-col sm:flex-row text-left gap-[10px] mt-[20px] sm:mt-[30px] items-start">
                            <input className="w-[20px] sm:w-[26px] h-[20px] sm:h-[26px]" type="checkbox" />
                            <p className="font-normal text-[13px] leading-[21px] text-[#696D70]">
                                Согласен с обработкой персональных <br /> данных в соответствии с политикой <br /> конфиденциальности
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
``