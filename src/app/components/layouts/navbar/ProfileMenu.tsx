import React from "react";
import { IoMdPerson } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";

export default function ProfileMenu() {
  return (
    <div className="flex items-center gap-1 sm:gap-2 cursor-pointer">
      <IoMdPerson
        className="text-gray-700 
        text-xl sm:text-2xl md:text-2xl lg:text-2xl 
        hover:text-blue-500 transition"
      />
      <IoIosArrowDown
        className="text-gray-600 
        text-sm sm:text-base md:text-lg lg:text-xl"
      />
    </div>
  );
}
