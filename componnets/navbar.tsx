"use client";
import Image from "next/image";
import { navbarLinks } from "@/lib/constants";
import Link from "next/link";
import { useState } from "react";

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      <nav className="w-full h-[48px] lg:h-[108px] lg:bg-[#280D0D]/35 rounded-[8px] lg:border lg:border-white/50 lg:px-8 relative z-50">
        <div className="flex items-center justify-between w-full h-full">
          <Image
            src="/MCWHITE.png"
            alt="MC Logo"
            width={48}
            height={48}
            className="lg:w-[78px] lg:h-[78px]"
          />
          <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden">
            <Image src="/Menu.svg" alt="Menu" width={48} height={48} />
          </button>
          <ul className="hidden lg:flex items-center justify-between">
            {navbarLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <span className="mx-4 text-white cursor-pointer font-cinzel font-bold text-[20px] leading-none transition-all duration-300 hover:text-white/20 hover:scale-105">
                  {link.name}
                </span>
              </Link>
            ))}
          </ul>
          <Link
            href="/"
            className="hidden lg:flex px-[20px] py-[17px] bg-[#8C1313] text-white rounded-[8px] font-cinzel font-bold text-[20px] leading-none transition-all duration-300 hover:bg-[#8C1313]/90 hover:shadow-[0_0_15px_rgba(140,19,19,0.5)] hover:scale-105"
          >
            Join Us
          </Link>
        </div>
      </nav>
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-50 backdrop-blur-sm"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}
      <div className={`fixed flex flex-col justify-start gap-[40px] top-0 right-0 bg-[#230F0FF7] h-full w-[204px] z-50 transform transition-transform duration-300 ease-in-out 
        ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} px-[30px] py-[36px] rounded-l-[8px]`}>
            {navbarLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <span className="text-white cursor-pointer font-cinzel font-bold text-[20px] leading-none transition-all duration-300 hover:text-white/20 hover:scale-105">
                  {link.name}
                </span>
              </Link>
            ))}
      </div>
    </>
  );
};

export default Navbar;
