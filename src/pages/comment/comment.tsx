import './comment.scss'
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import ReviewsSlider from './components/ReviewsSlider'
import AddComment from './components/AddComment'


// import img1 from '../../assets/images/Rectangle52.png'
// import img2 from '../../assets/images/Rectangle53.png'
// import img3 from '../../assets/images/Rectangle54.png'
// import img4 from '../../assets/images/Rectangle55.png'
// import img5 from '../../assets/images/Rectangle56.png'

export default function Comment() {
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
                        <BreadcrumbLink className="font-normal text-[13px] leading-[20px]" href="/PrivacyPolicy">Отзывы</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                </BreadcrumbList>
            </Breadcrumb>
            <h1 className="   font-bold  sm:font-bold text-[32px] sm:text-[30px] font-bold  md:text-[48px] leading-[54px] text-[#2C333D] my-[20px]">
                Отзывы
            </h1>
            <div className=" gap-[10px] mt-[20px]">
                <button className='px-[20px] py-[17px] font-medium text-[14px] leading-[11px] text-[#117FE3] bg-[#F6F8FB]' >Сначала новые</button>
                <button className='px-[20px] py-[17px] font-medium text-[14px] leading-[11px] text-[#5B5B5C] ' >Сначала старые</button>
            </div>


            <div className="flex flex-col lg:flex-row justify-between gap-[30px]">

        
             
                <ReviewsSlider/>
                
                

                <div className="big-box w-full mb-[60px] lg:mb-[110px] lg:w-auto flex flex-col items-center gap-[20px]">
                    <div className="background1 !w-full  ">
                        <div className="mt-[60px] sm:mt-[113px] ml-[25px]">
                            <h2 className="font-medium  sm:text-[22px] mb-[6px] leading-[26px] text-[#2C333D]">
                                Все для <br /> отоплления
                            </h2>
                            <button className="px-[6px] py-[8px] bg-[#011120] text-[#FFFFFF] font-bold text-[14px] leading-[19px] rounded-[6px] border-none">
                                до -30%
                            </button>
                        </div>
                    </div>

                    <div className="background2 !w-full   ">
                        <div className="mt-[60px] sm:mt-[113px] ml-[25px]">
                            <h2 className="font-medium  sm:text-[22px] mb-[6px] leading-[26px] text-[#2C333D]">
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
            <h1 className=" mt-[106px] font-bold  sm:font-bold text-[32px] sm:text-[30px] font-bold  md:text-[48px] leading-[54px] text-[#2C333D] my-[20px]">
            Оставить отзыв
            </h1>

            <AddComment/>
        </div>






    )
}
