import { Mail, Phone } from "lucide-react";
import { GrLocationPin } from "react-icons/gr";


export default function Location() {
    return (
        <div className="relative ">
            <div className="w-full flex flex-col items-center ">
                <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3A9f3cb62a1a9a8947d1f14e1a4a2a09e63f4a14608c1fae91a20e6c713cdcd06a&amp;source=constructor"
                    className='!w-[90%] border-[1px] border-[#E9ECEF] rounded-[10px] h-[611px] '
                ></iframe>
                <div className=" w-[85%] sm:w-[351px] absolute  items-center top-[371px] flex flex-col sm:right-[0px] sm:top-[51px] justify-between bg-white !h-[509px] p-6 rounded-[10px] shadow-[0px_4px_19px_0px_#171B2012]">
                    <div className="flex w-[90%] sm:w-[291px] mb-[23px] gap-[25px]  ">
                        <GrLocationPin className="!w-[27px] h-[27px] text-[#186FD4]" />
                        <div className="">
                            <h3 className=" font-bold text-[17px] leading-[21px] text-[#2F3134]">Адрес:</h3>
                            <p className=" font-normal text-[15px] leading-[21px] text-[#494D52]">369012, Карачаево-Черкесская <br /> Республика, г. Черкесск, ул <br /> Октябрьская, дом 301</p>
                        </div>
                    </div>
                    <div className="flex w-[90%] sm:w-[291px] mb-[23px] gap-[25px]  ">
                        <Phone className="!w-[27px] h-[27px] text-[#186FD4]" />
                        <div className="">
                            <h3 className=" font-bold text-[17px] leading-[21px] text-[#2F3134]">Телефон:</h3>
                            <p className=" font-normal text-[15px] leading-[21px] text-[#494D52]">8 (8782) 28-42-72</p>
                        </div>
                    </div>
                    <div className="flex w-[90%] sm:w-[291px] mb-[23px] gap-[25px]  ">
                        <Mail className="!w-[27px] h-[27px] text-[#186FD4]" />
                        <div className="">
                            <h3 className=" font-bold text-[17px] leading-[21px] text-[#2F3134]">Email адрес:</h3>
                            <p className=" font-normal text-[15px] leading-[21px] text-[#494D52]">info@stroiopttorg.ru</p>
                        </div>
                    </div>
                    <div className="flex w-[90%] sm:w-[291px] mb-[23px] justify-center  ">
                        <div className="">
                            <h3 className=" font-bold text-[17px] leading-[21px] text-[#2F3134]">Время работы:</h3>
                            <p className=" font-normal text-[15px] leading-[21px] text-[#494D52]">Ежедневно, с 8:00 до 18:00 <br />
                                Без перерыва и выходных</p>
                        </div>
                    </div>

                    <button className="py-[24px] px-[68px] bg-[#186FD4] text-[#FFFFFF] text-[13px] leading-[17px] font-semibold border-none rounded-[8px] w-full">Заказать звонок</button>
                </div>
            </div>
        </div>
    )
}
