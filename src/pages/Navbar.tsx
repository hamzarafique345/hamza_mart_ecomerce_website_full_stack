"use client";
import React, { useState } from "react";
import CardButton from "@/app/components/layouts/navbar/CardButton";
import Logo from "@/app/components/layouts/navbar/Logo";
import NavLinks from "@/app/components/layouts/navbar/NavLinks";
import ProfileMenu from "@/app/components/layouts/navbar/ProfileMenu";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white fixed top-0 left-0 z-50">
      <div className="flex justify-between items-center px-6  md:px-12">
        {/* Logo */}
        <Logo />

        {/* NavLinks for Desktop */}
        <div className="hidden md:flex space-x-8">
          <NavLinks />
        </div>

        {/* Right Side Buttons (Profile + Cart + Hamburger) */}
        <div className="flex items-center gap-6">
          {/* Profile + Cart for Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <ProfileMenu />
            <CardButton />
          </div>

          {/* Hamburger for Mobile */}
          <button
            className="md:hidden text-3xl text-gray-700 hover:text-black transition"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Overlay (background blur/dark) */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={() => setIsOpen(false)}
      />

      {/* Mobile Sidebar Menu */}
      <div
        className={`fixed top-0 right-0 h-screen w-72 bg-white shadow-xl transform transition-transform duration-300 ease-in-out z-50 flex flex-col`}
        style={{
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
        }}
      >
        {/* Header inside sidebar */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <Logo />
          <button
            className="text-3xl text-gray-700 hover:text-black transition"
            onClick={() => setIsOpen(false)}
          >
            <FiX />
          </button>
        </div>

        {/* Profile + Cart Row (top in sidebar) */}
        <div className="flex justify-center gap-6 px-6 py-4 border-b">
          <ProfileMenu />
          <CardButton />
        </div>

        {/* Links (Mobile => column) */}
        <div className="flex flex-col space-y-6 px-6 py-6 text-lg font-medium">
          <NavLinks />
        </div>

        {/* Spacer pushes footer down */}
        <div className="flex-grow" />

        {/* Footer inside sidebar (optional extra actions) */}
        <div className="px-6 py-4 border-t text-sm text-gray-500">
          © 2025 Hamza Mart
        </div>
      </div>
    </nav>
  );
}
