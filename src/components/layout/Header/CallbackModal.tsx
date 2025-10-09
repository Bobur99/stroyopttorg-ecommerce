import CloseBtnXIcon from "../../../assets/icons/xIcon.svg"; 

interface CallbackModalProps {
  callbackModalOpen: boolean;
  onClose: () => void;
}

function CallbackModal({ callbackModalOpen, onClose }: CallbackModalProps) {
  if (!callbackModalOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-[#011120]/85 z-50">
        {/* Кнопка закрытия */}
        <button
          onClick={onClose}
          className="absolute top-12 right-12 text-gray-400 hover:text-black text-2xl"
        >
          <img src={CloseBtnXIcon} width={28} height={28} alt="CloseBtnXIcon" />
        </button>
      <div className="bg-white rounded-[8px] shadow-xl w-full h-full max-w-[618px] max-h-[484px] p-10">
        

        {/* Заголовок */}
        <h2 className="text-xl font-bold text-center mb-6">
          Заказать обратный звонок
        </h2>

        {/* Форма */}
        <form className="h-full max-h-[348px] flex flex-col justify-between">
          {/* Имя */}
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-normal text-gray-700"
            >
              Ваше имя<span className="text-red-400">*</span>: 
            </label>
            <input required
              type="text"
              id="name"
              placeholder="Как к вам обращаться?"
              className="w-full mt-1 border border-gray-300 rounded-lg px-5 py-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Телефон */}
          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-normal text-gray-700"
            >
              Номер телефона<span className="text-red-400">*</span>: 
            </label>
            <input required
              type="tel"
              id="phone"
              placeholder="+7 (___) ___-__-__"
              className="w-full mt-1 border border-gray-300 rounded-lg px-5 py-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Чекбокс */}
          <div className="flex items-start space-x-2">
            <input required type="checkbox" id="agree" className="mt-1" />
            <label htmlFor="agree" className="text-sm text-[#696D70]">
              Согласен с обработкой персональных данных в соответствии с
              политикой конфиденциальности
            </label>
          </div>

          {/* Кнопка */}
          <button
            type="submit"
            className="w-full bg-blue-dark text-white py-6 rounded-[8px] font-bold text-sm"
          >
            ПЕРЕЗВОНИТЕ МНЕ
          </button>
        </form>
      </div>
    </div>
  );
}

export default CallbackModal