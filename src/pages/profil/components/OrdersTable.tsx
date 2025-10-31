import { useState } from "react";
import { TbPointFilled } from "react-icons/tb";
import { FaChevronRight } from "react-icons/fa";
import left from "../../../assets/icons/left.svg"
import right from "../../../assets/icons/right.svg"

export default function OrdersTable() {
  const orders = [
    { id: "#2365341-11", date: "16 Августа 2023", status: "обработка", total: "36 829 ₽" },
    { id: "#2356576-13", date: "1 Августа 2023", status: "выполнен", total: "11 299 ₽" },
    { id: "#577598-26", date: "17 Июля 2023", status: "отменен", total: "1 311 ₽" },
    { id: "#436879-12", date: "11 Января 2023", status: "обработка", total: "12 889 ₽" },
    { id: "#2365341-11", date: "10 Декабря 2022", status: "обработка", total: "2 829 ₽" },
    { id: "#112233-99", date: "15 Ноября 2021", status: "выполнен", total: "4 540 ₽" },
    { id: "#998877-77", date: "3 Октября 2021", status: "отменен", total: "7 829 ₽" },
    { id: "#445566-44", date: "2 Сентября 2021", status: "обработка", total: "5 299 ₽" },
    { id: "#889900-55", date: "1 Июля 2021", status: "выполнен", total: "8 239 ₽" },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const totalPages = Math.ceil(orders.length / itemsPerPage);

  const currentData = orders.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "обработка":
        return "text-[#FB5A00] border-[#FF6915]";
      case "выполнен":
        return "text-[#11A342] border-[#11A342]";
      case "отменен":
        return "text-[#F81D2A] border-[#F81D2A]";
      default:
        return "";
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const prevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div className="mt-[30px] max-h-[464px] h-full mb-[110px] !mx-[20px]">
      {/* Header */}
      <div className="flex items-center justify-around border-[1px] px-[20px] border-[#EDF0F2] text-left !max-h-[80px] !h-full rounded-t-[8px]">
        <p className="pl-[20px] my-[29.5px] font-bold text-[14px] leading-[24px] text-[#45484A] uppercase max-w-[350px] w-full">Номер</p>
        <p className="font-bold text-[14px] leading-[24px] text-[#45484A] uppercase max-w-[312px] w-full">Дата</p>
        <p className="font-bold text-[14px] leading-[24px] text-[#45484A] uppercase !max-w-[331px] w-full">Статус</p>
        <p className="font-bold text-[14px] leading-[24px] text-[#45484A] uppercase !max-w-[129px] w-full">Итого</p>
      </div>

      {/* Table rows */}
      {currentData.map((order, i) => (
        <div key={i} className="flex items-center justify-around border-[1px] px-[20px] border-[#EDF0F2] !max-h-[80px] !h-full">
          <p className="my-[29.5px] font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px]">
            {order.id}
          </p>
          <p className="font-normal text-[16px] leading-[21px] text-[#2C333D] max-w-[350px] w-full px-[20px]">
            {order.date}
          </p>
          <div className="!max-w-[351px] w-full">
            <button
              className={`py-[5px] !max-w-[100px] w-full px-[9px] font-medium text-[11px] leading-[21px] uppercase border-[1px] flex items-center gap-[9px] rounded-[8px] ${getStatusStyle(order.status)}`}
            >
              <TbPointFilled /> {order.status}
            </button>
          </div>
          <p className="font-normal text-[20px] leading-[22px] text-[#003B73] !max-w-[136px] w-full">
            {order.total}
          </p>
          <button className="bg-[#F6F8FB] px-[20px] !max-w-[50px] w-full flex justify-center items-center !max-h-[50px] !h-[50px] text-[#186FD4]">
            <FaChevronRight />
          </button>
        </div>
      ))}

      {/* Pagination */}
      <div className="flex justify-start items-center gap-[10px] mt-[20px]">
        <button
          onClick={prevPage}
          disabled={currentPage === 1}
          className="px-4 flex  items-center gap-[10px] py-2 border rounded disabled:opacity-40"
        >
            <img src={left} alt="" />
          Назад
        </button>

        {Array.from({ length: totalPages }).map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentPage(i + 1)}
            className={`px-4 py-2 border rounded ${currentPage === i + 1 ? "bg-[#186FD4] text-white" : ""}`}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={nextPage}
          disabled={currentPage === totalPages}
          className="px-4 flex items-center  gap-[10px]  py-2 border rounded disabled:opacity-40"
        >
            <img src={right} alt="" />
          Далее
        </button>
      </div>
    </div>
  );
}
