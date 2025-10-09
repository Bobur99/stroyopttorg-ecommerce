import newsImg1 from "@/assets/images/newsImg1.svg"
import newsImg2 from "@/assets/images/newsImg2.svg"
import newsImg3 from "@/assets/images/newsImg3.svg"
import newsImg4 from "@/assets/images/newsImg4.svg"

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
  }
];


function LastNews() {
  return (
    <div className="container py-[100px]">
        <div>

            <div className="flex justify-between items-center mb-7">
                <h2 className="text-3xl font-bold text-[#2C333D]">Последние новости</h2>
                <button className="py-4 px-5 font-medium text-[14px] text-[#117FE3] rounded-[6px] bg-[#F6F8FB]">Больше новостей</button>
            </div>
            <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-5">
                {newsData.map((news)=>(
                    <div className="card-news h-[360px]">
                    <div className=""><img className="" src={news.image} alt={news.title} /></div>
                    <div className="news-content flex flex-col justify-between h-[134px] mt-4">
                        <h5 className="font-medium text-[18px] text-[#2C333D]">{news.title}</h5>
                        <p className="font-normal text-[16px] text-[#393939]" >{news.text}</p>
                        <p className="font-normal text-[13px] text-[#000000]">{news.date}</p>
                    </div>
                </div>
                ))}
            </div>

        </div>
    </div>
  )
}

export default LastNews