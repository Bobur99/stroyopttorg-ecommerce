import React from 'react';
import { FaCamera } from 'react-icons/fa'; // FaCamera ikonkasini import qilish

export default function AddComment() {
    return (
        <div className="max-w-[736px] mb-[110px] p-6 bg-white  rounded-lg">
            <h2 className="text-2xl font-semibold mb-6">Оставить отзыв</h2>
            <form>
                <div className="flex flex-col md:flex-row gap-4 mb-6">
                    <div className="flex-1">
                        <label htmlFor="name-ui-ri" className="block text-sm font-medium text-gray-700 mb-1">
                            Ваше имя <span className="text-red-500">*</span>:
                        </label>
                        <input
                            type="text"
                            id="name-ui-ri"
                            placeholder="Введите ваше имя"
                            className="mt-1 block w-full px-3 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm placeholder-gray-400"
                        />
                    </div>

                    <div className="flex-1">
                        <label htmlFor="email-ui-ri" className="block text-sm font-medium text-gray-700 mb-1">
                            Email <span className="text-red-500">*</span>:
                        </label>
                        <input
                            type="email"
                            id="email-ui-ri"
                            placeholder="Введите ваш электронный адрес"
                            className="mt-1 block w-full px-3 py-3 border border-gray-300 rounded-md  focus:ring-blue-500 focus:border-blue-500 sm:text-sm placeholder-gray-400"
                        />
                    </div>
                </div>

                <div className="mb-6">
                    <label htmlFor="reviewText-ui-ri" className="block text-sm font-medium text-gray-700 mb-1">
                        Текст отзыва <span className="text-red-500">*</span>:
                    </label>
                    <textarea
                        id="reviewText-ui-ri"
                        placeholder="Ваш отзыв"
                        className="mt-1 block w-full px-3 py-3 border border-gray-300 rounded-md  focus:ring-blue-500 focus:border-blue-500 sm:text-sm resize-none placeholder-gray-400"
                    ></textarea>
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Прикрепить фото:
                    </label>
                    <div className="mt-1 flex justify-center items-center border-2 border-dashed border-gray-300 rounded-md h-36 cursor-pointer hover:border-blue-400 transition duration-150 ease-in-out">
                        <div className="text-center">
                            <FaCamera className="mx-auto h-8 w-8 text-gray-400 text-3xl" />
                            <p className="mt-2 text-sm text-gray-600">
                                Нажмите для загрузки или перетащите файл в это поле
                            </p>
                        </div>
                        <input
                            id="photo-upload-ui-ri"
                            type="file"
                            className="sr-only"
                            accept="image/*"
                        />
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center !justify-between mt-8">
                    <div className="flex items-center mb-4 sm:mb-0 gap-[30px]">
                        <button
                            type="submit"
                            className="w-full sm:w-auto px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition duration-150 ease-in-out"
                        >
                            ОТПРАВИТЬ
                        </button>
                        <div className="flex ">
                            <input
                                id="agreedToPrivacy-ui-ri"
                                type="checkbox"
                                className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <label htmlFor="agreedToPrivacy-ui-ri" className="ml-2 block text-sm text-gray-900 select-none">
                                Согласен с обработкой персональных данных в соответствии с политикой <br /> конфиденциальности
                            </label>
                        </div>
                    </div>


                </div>
            </form>
        </div>
    )
}
