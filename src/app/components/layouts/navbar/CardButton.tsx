import React from "react";
import { FaBagShopping } from "react-icons/fa6";

export default function CardButton() {
  return (
    <div className="flex items-center justify-center">
      <FaBagShopping
        className="text-gray-700 
        text-xl sm:text-2xl md:text-2xl lg:text-2xl 
        cursor-pointer hover:text-blue-500 transition"
      />
    </div>
  );
}
