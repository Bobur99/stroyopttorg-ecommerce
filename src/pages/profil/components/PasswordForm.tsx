import  { useState } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

export default function PasswordForm() {
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showRepeat, setShowRepeat] = useState(false);

  return (
    <div className="max-w-[500px] mt-[25px] bg-white rounded-[10px] border border-[#E5E9ED] p-[30px] shadow-sm">
      <form className="flex flex-col gap-[20px]">
        {/* Текущий пароль */}
        <div className="flex flex-col gap-[8px]">
          <label className="text-[14px] text-[#2B2E31] font-medium">
            Текущий пароль <span className="text-[#E63946]">*</span>
          </label>
          <div className="relative">
            <input
              type={showCurrent ? "text" : "password"}
              placeholder="пароль"

              className="w-full border border-[#E5E9ED] rounded-[8px] py-[14px] px-[16px] text-[16px] text-[#2B2E31] focus:outline-none"
            />
            <div
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#8C8C8C] cursor-pointer"
            >
              {showCurrent ? <AiOutlineEyeInvisible size={22} /> : <AiOutlineEye size={22} />}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[8px]">
          <label className="text-[14px] text-[#2B2E31] font-medium">
            Новый пароль <span className="text-[#E63946]">*</span>
          </label>
          <div className="relative">
            <input
              type={showNew ? "text" : "password"}
              placeholder="Введите пароль"
              className="w-full border border-[#E5E9ED] rounded-[8px] py-[14px] px-[16px] text-[16px] text-[#2B2E31] placeholder:text-[#C0C4C8] focus:outline-none"
            />
            <div
              onClick={() => setShowNew(!showNew)}
              className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#8C8C8C] cursor-pointer"
            >
              {showNew ? <AiOutlineEyeInvisible size={22} /> : <AiOutlineEye size={22} />}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[8px]">
          <label className="text-[14px] text-[#2B2E31] font-medium">
            Повторите пароль <span className="text-[#E63946]">*</span>
          </label>
          <div className="relative">
            <input
              type={showRepeat ? "text" : "password"}
              placeholder="Введите пароль"
              className="w-full border border-[#E5E9ED] rounded-[8px] py-[14px] px-[16px] text-[16px] text-[#2B2E31] placeholder:text-[#C0C4C8] focus:outline-none"
            />
            <div
              onClick={() => setShowRepeat(!showRepeat)}
              className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[#8C8C8C] cursor-pointer"
            >
              {showRepeat ? <AiOutlineEyeInvisible size={22} /> : <AiOutlineEye size={22} />}
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="mt-[10px] bg-[#186FD4] hover:bg-[#145EB3] transition-colors text-white text-[16px] font-semibold py-[14px] rounded-[8px]"
        >
          СОХРАНИТЬ
        </button>
      </form>
    </div>
  );
}
