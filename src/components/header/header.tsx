"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "../../../public/Logo (1).png";
import Icon from "../ui/icon";
import ShoppingCard from "../ui/shoppingCard";

import ProfileDropdown from "../profile/profileDropdown";
import MobileSheetHeader from "../ui/mobileSheetHeader";

const Header = () => {
  const headerLinks = [
    { label: "فروشگاه", href: "/store", id: 1 },
    { label: "پرفروش ترین ها", href: "/bestsellers", id: 2 },
    { label: "مشترکین", href: "/subscribers", id: 3 },
    { label: "درباره ما", href: "/aboutus", id: 4 },
  ];

  return (
    <header className="w-full flex items-center justify-between p-3 relative ">
      {/* Navigation Links */}
      <nav className="w-1/2 flex items-center justify-between py-2">
        {/* <Icon name={"menu"} className="md:hidden" /> */}
        <MobileSheetHeader />
        <ul className="hidden md:flex">
          {headerLinks.map((linkItem) => (
            <li key={linkItem.id} className="cursor-pointer px-4">
              <Link href={linkItem.href}>{linkItem.label}</Link>
            </li>
          ))}
        </ul>
        {/* Logo */}
        <div>
          <Link href="/">
            <Image src={logo} alt="logo" className="w-7 h-7" />
          </Link>
        </div>
      </nav>

      <div className="flex w-2/3 md:w-1/2 py-2" dir="ltr">
        <div className="flex w-1/2 justify-evenly gap-2 md:gap-0">
          <div aria-label="ProfileDropdown">
            <ProfileDropdown />
          </div>
          <div aria-label="ShoppingCard">
            <ShoppingCard></ShoppingCard>
          </div>
          <div aria-label="Search">
            <Icon name="search" className="cursor-pointer" hover />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
