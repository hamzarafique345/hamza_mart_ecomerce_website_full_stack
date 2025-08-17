import Image from "next/image";
import React from "react";

export default function Logo() {
  return (
    <div className="relative w-32 h-20 sm:w-36 sm:h-20 md:w-40 md:h-20 lg:w-44 lg:h-20 xl:w-48 xl:h-24">
      <Image
        src="/images/logo.png"
        alt="Hamza Mart Logo"
        fill
        className="object-contain"
        priority
      />
    </div>
  );
}
