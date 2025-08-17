import Link from "next/link";
import React from "react";

interface NavData {
  name: string;
  href: string;
}

export default function NavLinks() {
  const navLinks: NavData[] = [
    { name: "Home", href: "/home" },
    { name: "Categories", href: "/categories" },
    { name: "Services", href: "/services" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <nav>
      <ul className="flex flex-col gap-4 md:flex-row md:gap-8">
        {navLinks.map((data: NavData, i: number) => (
          <li key={i}>
            <Link
              href={data.href}
              className="text-gray-700 hover:text-blue-600 transition-colors duration-300 font-medium"
            >
              {data.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
