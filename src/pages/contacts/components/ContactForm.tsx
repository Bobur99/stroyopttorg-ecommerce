export default function ContactForm() {
    return (
        <div className=" py-10 flex justify-center px-4 sm:px-6 lg:px-8">
        <div className="w-full  max-w-[700px] p-6 sm:p-8   ">
            <h2 className="text-xl sm:text-2xl font-bold text-center mb-6 leading-snug">
                У вас есть вопросы? <br className="sm:hidden" />
                <span className="text-gray-800 block sm:inline">С радостью ответим на них!</span>
            </h2>
    
            <form className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Ваше имя <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            placeholder="Введите ваше имя"
                            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
    
                    <div>
                        <label className="block text-sm font-medium mb-1">
                            Номер телефона <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="tel"
                            placeholder="+7 ( ) - -"
                            className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>
                </div>
    
                <div>
                    <label className="block text-sm font-medium mb-1">
                        Текст сообщения <span className="text-red-500">*</span>
                    </label>
                    <textarea
                        rows={4}
                        placeholder="Введите ваш вопрос"
                        className="w-full border border-gray-300 rounded-md p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    ></textarea>
                </div>
    
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-[30px]">
                    <button
                        type="submit"
                        className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-md transition"
                    >
                        ОТПРАВИТЬ
                    </button>
    
                    <div className="flex items-start gap-2">
                        <input type="checkbox" id="agree" className="w-[22px] h-[22px] accent-blue-600 shrink-0 mt-[2px]" />
                        <label htmlFor="agree" className="text-sm text-[#696D70] leading-tight">
                            Согласен с обработкой персональных данных в соответствии с политикой конфиденциальности
                        </label>
                    </div>
                </div>
            </form>
        </div>
    </div>
    );
}