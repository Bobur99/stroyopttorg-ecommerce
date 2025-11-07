import { Tabs, TabsContent, TabsList, TabsTrigger, TabsTrigger2 } from "@/components/ui/tabs"
import icon1 from "../../assets/icons/Frame1.svg"
import icon2 from "../../assets/icons/Frame2.svg"
import icon3 from "../../assets/icons/Frame3.svg"
import icon4 from "../../assets/icons/Frame4.svg"
import icon5 from "../../assets/icons/Frame5.svg"
import icon6 from "../../assets/icons/Frame6.svg"
import icon7 from "../../assets/icons/Frame7.svg"


import icon2_1 from "../../assets/icons/Frame2.1.svg"
import icon2_2 from "../../assets/icons/Frame2.2.svg"
import icon2_3 from "../../assets/icons/Frame2.3.svg"
import icon2_4 from "../../assets/icons/Frame2.4.svg"
import icon2_5 from "../../assets/icons/Frame2.5.svg"
import icon2_6 from "../../assets/icons/Frame2.6.svg"
import location from "../../assets/icons/location.svg"
import pen from "../../assets/icons/pen.svg"
import basket from "../../assets/icons/basket.svg"


import { TbPointFilled } from "react-icons/tb";
import { FaChevronRight } from "react-icons/fa6";


import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import PasswordForm from "./components/PasswordForm"
import OrdersTable from "./components/OrdersTable"



export default function Profil() {
    return (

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
                        <BreadcrumbLink className="font-normal text-[13px] leading-[20px]" href="/contacts">Личный кабинет</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                </BreadcrumbList>
            </Breadcrumb>
            <h1 className="font-bold text-[32px] sm:text-[30px] font-bold  md:text-[48px] leading-[54px] text-[#2C333D] my-[20px]">
                Личный кабинет
            </h1>


            <Tabs defaultValue="account" className=" flex gap-[20px] py-[18px]">
                <TabsList className="felx flex-col shadow-[0px_4px_19px_0px_#171B2012] w-[331px] ">
                    <TabsTrigger value="account" className=" !pl-[33px] border-b border-b-[#EDF0F2] rounded-t-[6px]" > <img src={icon1} alt="" /> Мой аккаунт</TabsTrigger>
                    <TabsTrigger value="profile" className=" !pl-[33px] border-b border-b-[#EDF0F2]" ><img src={icon2} alt="" /> Изменить профиль</TabsTrigger>
                    <TabsTrigger value="orders" className=" !pl-[33px] border-b border-b-[#EDF0F2]" ><img src={icon3} alt="" />Мои заказы</TabsTrigger>
                    <TabsTrigger value="delivery" className=" !pl-[33px] border-b border-b-[#EDF0F2]" ><img src={icon4} alt="" />Адрес доставки</TabsTrigger>
                    <TabsTrigger value="product" className=" !pl-[33px] border-b border-b-[#EDF0F2]" ><img src={icon5} alt="" />Избранные товары</TabsTrigger>
                    <TabsTrigger value="password" className=" !pl-[33px] border-b border-b-[#EDF0F2]" ><img src={icon6} alt="" />Сменить пароль</TabsTrigger>
                    <TabsTrigger value="LogOut" className=" !pl-[33px] "><img src={icon7} alt="" />Выйти из аккаунта</TabsTrigger>
                </TabsList>
                <TabsContent value="account"><div className=" ">
                    <h3 className=" font-medium text-[20px] leading-[26px] text-[#2C333D]" >Здравствуйте, Евгений!</h3>
                    <TabsList className="felx !max-w-[1269px] mt-[25px] w-full gap-[15px]">
                        <TabsTrigger2 value="account" className="!maw-w-[199px] box-1 !border-[1px] !border-[#EFF1F3] flex flex-col  rounded-[5px] " > <img src={icon2_1} className="" alt="" /> Мой аккаунт</TabsTrigger2>
                        <TabsTrigger2 value="profile" className="!maw-w-[199px] !border-[1px] !border-[#EFF1F3] flex flex-col  rounded-[5px] " ><img src={icon2_2} alt="" /> Изменить профиль</TabsTrigger2>
                        <TabsTrigger2 value="delivery" className="!maw-w-[199px] !border-[1px] !border-[#EFF1F3] flex flex-col  rounded-[5px] " ><img src={icon2_3} alt="" />Адрес доставки</TabsTrigger2>
                        <TabsTrigger2 value="product" className="!maw-w-[199px] !border-[1px] !border-[#EFF1F3] flex flex-col  rounded-[5px] " ><img src={icon2_4} alt="" />Избранное</TabsTrigger2>
                        <TabsTrigger2 value="password" className="!maw-w-[199px] !border-[1px] !border-[#EFF1F3] flex flex-col  rounded-[5px] " ><img src={icon2_5} alt="" />Сменить пароль</TabsTrigger2>
                        <TabsTrigger2 value="LogOut" className="!maw-w-[199px] !border-[1px] !border-[#EFF1F3] flex flex-col  rounded-[5px] " ><img src={icon2_6} alt="" />Выйти</TabsTrigger2>
                    </TabsList>
                    <div className="mt-[60px]">
                        <h3 className=" font-medium mx-[20px] text-[20px] leading-[26px] text-[#2C333D] " >Текущие заказы</h3>
                        <div className="mt-[30px]  max-h-[464px] h-full mb-[110px] !mx-[20px] ">
                            <div className=" flex items-center  justify-around border-[1px] px-[20px]  border-[#EDF0F2] text-left !max-h-[80px] !h-full  rounded-t-[8px] ">
                                <p className=" pl-[20px] my-[29.5px] font-bold text-[14px] leading-[24px] text-[#45484A] uppercase max-w-[350px] w-full  " >Номер</p>
                                <p className="font-bold text-[14px] leading-[24px] text-[#45484A] uppercase max-w-[312px] w-full  " >Дата</p>
                                <p className=" font-bold text-[14px] leading-[24px] text-[#45484A] uppercase  !max-w-[331px] w-full ">Статус</p>
                                <p className=" font-bold text-[14px] leading-[24px] text-[#45484A] uppercase  !max-w-[129px] w-full  ">Итого</p>
                            </div>
                            <div className=" flex items-center justify-around border-[1px] px-[20px] border-[#EDF0F2] !max-h-[80px] !h-full ">
                                <p className=" my-[29.5px] font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px] " >#2365341-11</p>
                                <p className=" font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px] " >16 Августа 2023</p>
                                <div className=" !max-w-[351px] w-full ">
                                    <button className=" py-[5px] px-[9px] font-medium text-[11px] leading-[21px] uppercase text-[#FB5A00] border-[1px] flex  items-center gap-[9px] !border-[#FF6915] rounded-[8px] " > <TbPointFilled /> Обработка</button>
                                </div>
                                <p className=" font-normal text-[20px] leading-[22px] text-[#003B73] !max-w-[136px] w-full" >36 829 ₽</p>
                                <button className="bg-[#F6F8FB] px-[20px] !max-w-[50px] w-full  flex justify-center items-center !max-h-[50px] !h-[50px] text-[#186FD4] " >
                                    <FaChevronRight />
                                </button>
                            </div>
                            <div className=" flex items-center justify-around border-[1px] px-[20px] border-[#EDF0F2] !max-h-[80px] !h-full ">
                                <p className=" my-[29.5px] font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px] " >#2356576-13</p>
                                <p className=" font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px] " >1 Августа 2023</p>
                                <div className=" !max-w-[351px] w-full ">
                                    <button className=" py-[5px] px-[9px] font-medium text-[11px] leading-[21px] uppercase text-[#11A342] border-[1px] flex  items-center gap-[9px] !border-[#11A342] rounded-[8px] " > <TbPointFilled /> Выполнен</button>
                                </div>
                                <p className=" font-normal text-[20px] leading-[22px] text-[#003B73] !max-w-[136px] w-full" >11 299 ₽</p>
                                <button className="bg-[#F6F8FB] px-[20px] !max-w-[50px] w-full  flex justify-center items-center !max-h-[50px] !h-[50px] text-[#186FD4] " >
                                    <FaChevronRight />
                                </button>
                            </div>
                            <div className=" flex items-center justify-around border-[1px] px-[20px] border-[#EDF0F2] !max-h-[80px] !h-full ">
                                <p className=" my-[29.5px] font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px] " >#577598-26</p>
                                <p className=" font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px] " >17 Июля 2023</p>
                                <div className=" !max-w-[351px] w-full ">
                                    <button className=" py-[5px] px-[15px] font-medium text-[11px] leading-[21px] uppercase text-[#F81D2A] border-[1px] flex  items-center gap-[9px] !border-[#F81D2A] rounded-[8px] " > <TbPointFilled /> Отменен</button>
                                </div>
                                <p className=" font-normal text-[20px] leading-[22px] text-[#003B73] !max-w-[136px] w-full" >1 311 ₽</p>
                                <button className="bg-[#F6F8FB] px-[20px] !max-w-[50px] w-full  flex justify-center items-center !max-h-[50px] !h-[50px] text-[#186FD4] " >
                                    <FaChevronRight />
                                </button>
                            </div>
                            <div className=" flex items-center justify-around border-[1px] px-[20px] border-[#EDF0F2] !max-h-[80px] !h-full ">
                                <p className=" my-[29.5px] font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px] " >#436879-12</p>
                                <p className=" font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px] " >11 Января 2023</p>
                                <div className=" !max-w-[351px] w-full ">
                                    <button className=" py-[5px] px-[9px] font-medium text-[11px] leading-[21px] uppercase text-[#FB5A00] border-[1px] flex  items-center gap-[9px] !border-[#FF6915] rounded-[8px] " > <TbPointFilled /> Обработка</button>
                                </div>
                                <p className=" font-normal text-[20px] leading-[22px] text-[#003B73] !max-w-[136px] w-full" >12 889 ₽</p>
                                <button className="bg-[#F6F8FB] px-[20px] !max-w-[50px] w-full  flex justify-center items-center !max-h-[50px] !h-[50px] text-[#186FD4] " >
                                    <FaChevronRight />
                                </button>
                            </div>
                            <div className=" flex items-center justify-around border-[1px] px-[20px] border-[#EDF0F2] !max-h-[80px] !h-full ">
                                <p className=" my-[29.5px] font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px] " >#2365341-11</p>
                                <p className=" font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px] " >10 Декабря 2022</p>
                                <div className=" !max-w-[351px] w-full ">
                                    <button className=" py-[5px] px-[9px] font-medium text-[11px] leading-[21px] uppercase text-[#FB5A00] border-[1px] flex  items-center gap-[9px] !border-[#FF6915] rounded-[8px] " > <TbPointFilled /> Обработка</button>
                                </div>
                                <p className=" font-normal text-[20px] leading-[22px] text-[#003B73] !max-w-[136px] w-full" >2 829 ₽</p>
                                <button className="bg-[#F6F8FB] px-[20px] !max-w-[50px] w-full  flex justify-center items-center !max-h-[50px] !h-[50px] text-[#186FD4] " >
                                    <FaChevronRight />
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
                </TabsContent>
                <TabsContent value="profile"  >
                    <div className="felx !max-w-[1269px] mt-[25px] w-full gap-[15px]">
                        <h3>Изменить профиль</h3>
                        <div className="!max-w-[681px] w-full border-[1px] border-[#EDF0F2] rounded-[8px]  mt-[25px] p-6">
                            <form className="flex flex-col gap-5">
                                <div className="flex flex-col gap-2">
                                    <label className="text-[14px] text-[#1E1E1E]">
                                        Email <span className="text-[#EB5757]">*</span>:
                                    </label>
                                    <input
                                        type="email"
                                        placeholder="Введите ваш email"
                                        className="border border-[#E0E0E0] rounded-[6px] h-[50px] px-4 placeholder:text-[#BDBDBD] focus:outline-none focus:ring-1 focus:ring-[#2F80ED]"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[14px] text-[#1E1E1E]">
                                        ФИО <span className="text-[#EB5757]">*</span>:
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Введите ваш email"
                                        className="border border-[#E0E0E0] rounded-[6px] h-[50px] px-4 placeholder:text-[#BDBDBD] focus:outline-none focus:ring-1 focus:ring-[#2F80ED]"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[14px] text-[#1E1E1E]">
                                        Номер телефона <span className="text-[#EB5757]">*</span>:
                                    </label>
                                    <input
                                        type="tel"
                                        placeholder="+7 ( )  -   -"
                                        className="border border-[#E0E0E0] rounded-[6px] h-[50px] px-4 placeholder:text-[#BDBDBD] focus:outline-none focus:ring-1 focus:ring-[#2F80ED]"
                                    />
                                </div>

                                <div className="flex flex-col gap-2">
                                    <label className="text-[14px] text-[#1E1E1E]">
                                        Регион <span className="text-[#EB5757]">*</span>:
                                    </label>
                                    <input
                                        type="text"
                                        placeholder="Ваш регион"
                                        className="border border-[#E0E0E0] rounded-[6px] h-[50px] px-4 placeholder:text-[#BDBDBD] focus:outline-none focus:ring-1 focus:ring-[#2F80ED]" />
                                </div>

                                <button
                                    type="button"
                                    className="bg-[#2F80ED] text-white h-[60px] mt-2 rounded-[6px] font-medium text-[14px] hover:bg-[#186FD4] transition-all">
                                    СОХРАНИТЬ ИЗМЕНЕНИЯ
                                </button>
                            </form>
                        </div>
                    </div>
                </TabsContent>
                <TabsContent value="orders">
                    <div className="felx !max-w-[1269px] mt-[25px] w-full gap-[15px]">
                        <h3>История заказов</h3>
                        <OrdersTable/>
                    </div>
                </TabsContent>
                <TabsContent value="delivery">
                    <div className="felx !max-w-[1269px] mt-[25px] w-full gap-[15px]">
                        <h3>Мой адрес доставки</h3>
                        <div className=" border-1  my-[25px] border-[#F1F1F1] rounded-[8px]">
                            <div className=" pl-[30px] pb-[20px] items-center flex justify-between ">
                                <h4 className=" font-medium text-[19px] leading-[23px] text-[#121214]" >Евгений Иванов</h4>
                                <button className=" flex gap-[10px] rounded-tr-[8px]  px-[22px] py-[20px] bg-[#F6F8FB] text-[#186FD4] font-medium text-[13px] leading-[23px] uppercase " > <img src={location} alt="" /> адрес доставки</button>
                            </div>
                            <div className=" flex px-[30px] justify-between pb-[30px] items-center mt-[13px] ">
                                <p className=" font-medium text-[15px] leading-[25px] text-[#3B3B3E]" >
                                    056734, Mосква, Poccия, улица <br /> Варшавская, 37/5, кв.574
                                </p>
                                <p className=" font-medium text-[15px] leading-[25px] text-[#3B3B3E] " >
                                    <span className=" font-normal text-[14px] leading-[25px] text-[#87878D] " >Телефон</span> <br />
                                    +7 (956) 373-46-33
                                </p>
                                <p className=" font-medium text-[15px] leading-[25px] text-[#3B3B3E] " >
                                    <span className=" font-normal text-[14px] leading-[25px] text-[#87878D] " >Email</span> <br />
                                    exampleofemail@gmail.com
                                </p>
                            </div>
                            <div className=" border-1 !max-w-[317px] flex w-full justify-between rounded-tr-[8px] border-[#F1F1F1] ">
                                <button className=" flex  px-[30px] py-[18px] font-medium text-[11px] leading-[23px] text-[#1E1E1E] items-center gap-[9px] " >
                                    <img className="!max-w-[16px] !max-h-[16px] w-full h-full" src={pen} alt="" /> Редактировать
                                </button>
                                <button className=" flex  px-[30px] py-[18px] font-medium text-[11px] leading-[23px] text-[#1E1E1E] items-center gap-[9px]  " >
                                    <img src={basket} className="!max-w-[16px] !max-h-[16px] w-full h-full"  alt="" /> Удалить</button>
                            </div>
                        </div>

                    </div>
                </TabsContent>
                <TabsContent value="product">
                <div className="felx !max-w-[1269px] mt-[25px] w-full gap-[15px]">
                        <h3>none</h3>
                        
                    </div>
                </TabsContent>
                <TabsContent value="password">
                <div className="felx !max-w-[1269px] mt-[25px] w-full gap-[15px]">
                        <h3>Сменить пароль</h3>
                        <PasswordForm/>
                    </div>
                </TabsContent>
                <TabsContent value="LogOut">Change y here.</TabsContent>
            </Tabs>
        </div>
    )
}
