"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, UserCircle2, Menu, X, } from "lucide-react";
import { useState } from "react";
import { AuthProvider } from "@/context/AuthContext";
import HeaderClientButtons from "./HeaderClientButtons";


function Header() {
  const [mobileMenu, setMobileMenu] = useState(false);

  const menuList = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about-us" },
    { name: "Contact", link: "/contact-us" },
  ];


  return (
    <AuthProvider>
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-500 overflow-hidden">

        {/* MAIN NAVBAR */}
        <nav className="max-w-400 mx-auto px-5 md:px-10 lg:px-16 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center shrink-0">
            <Image src="/svgs/web_logo.png" alt="Store Logo" width={120} height={60} priority className="w-24 md:w-28 h-auto object-contain" />
          </Link>


          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-9">
            {menuList.map((item) => (
              <Link
                key={item.name}
                href={item.link}
                className="text-sm font-medium text-gray-700 hover:text-black transition-colors relative group"
              >
                {item.name}

                <span className="absolute -bottom-2 left-0 w-0 h-0.5 bg-black group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>


          <div className="flex items-center gap-2 md:gap-4">

            <Link
              href="/search"
              title="Search products"
              className="h-10 w-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
            >
              <Search size={20} strokeWidth={1.8} />
            </Link>

            <HeaderClientButtons />

            <Link href="/admin" title="My Account" className="h-10 w-10 hidden md:flex items-center justify-center rounded-full hover:bg-gray-100 transition">
              <UserCircle2 size={21} strokeWidth={1.8} />
            </Link>

            {/* MOBILE MENU BUTTON */}
            <button
              onClick={() => setMobileMenu(!mobileMenu)}
              className="md:hidden h-10 w-10 flex items-center justify-center rounded-full hover:bg-gray-100"
              aria-label="Toggle navigation"
              aria-expanded={mobileMenu}
            >
              {mobileMenu ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </nav>


        {/* MOBILE MENU */}
        {mobileMenu && (
          <div className="md:hidden border-t border-gray-100 bg-white px-5 py-5 shadow-lg">

            <div className="flex flex-col gap-1">
              {menuList.map((item) => (
                <Link
                  key={item.name}
                  href={item.link}
                  onClick={() => setMobileMenu(false)}
                  className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-gray-100 transition"
                >
                  {item.name}
                </Link>
              ))}

              <Link
                href="/admin"
                onClick={() => setMobileMenu(false)}
                className="px-4 py-3 rounded-lg text-sm font-medium hover:bg-gray-100 flex items-center gap-3"
              >
                <UserCircle2 size={18} />
                My Account
              </Link>

            </div>
          </div>
        )}

      </header>
    </AuthProvider>
  );
}

export default Header;
