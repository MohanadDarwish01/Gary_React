
"use client";

import { useState, useEffect } from "react";
import { getDictionary } from "@/i18n/dictionaries";

import { HeaderLogo } from "./header/header-logo";
import { HeaderNavigation } from "./header/header-navigation";
import { HeaderActions } from "./header/header-actions";
import { MobileNavigation } from "./header/mobile-navigation";

export function Header({ locale }) {
  const dictionary = getDictionary(locale);

  const [location, setLocation] = useState("new-cairo");
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Temporary data until authentication is integrated
  const user = {
    name: locale === "ar" ? "الدولي الكبير" : "User Account",
    email: "honda123@gmail.com",
  };

  return (
    <header
      className={`
        fixed inset-x-0 top-0 z-50
        flex h-[60px] w-full items-center justify-center
        transition-[background-color,box-shadow,backdrop-filter]
        duration-300 ease-in-out
        lg:h-[70px]
        ${
          isScrolled
            ? "bg-white/95 shadow-[0_4px_24px_rgba(0,0,0,0.08)] backdrop-blur-xl"
            : "bg-transparent"
        }
      `}
    >
      <div className=" flex h-full w-full  items-center justify-between gap-6 px-5 lg:px-10 xl:px-14">

        {/* Desktop Actions */}
        <div className="hidden 2xl:flex">
          <HeaderActions
            locale={locale}
            dictionary={dictionary}
            user={user}
            location={location}
            onLocationChange={setLocation}
            notificationCount={0}
          />
        </div>

        {/* Desktop Navigation */}
        <div className="hidden h-full min-w-0 items-center 2xl:flex">
          <HeaderNavigation
            locale={locale}
            dictionary={dictionary}
          />
        </div>

        {/* Mobile Navigation */}
        <MobileNavigation
          locale={locale}
          dictionary={dictionary}
          user={user}
          location={location}
          onLocationChange={setLocation}
        />

        {/* Logo */}
        <HeaderLogo locale={locale} />

      </div>
    </header>
  );
}
