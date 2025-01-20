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
    <header className="w-full grid grid-cols-3 items-center justify-between p-3 relative ">
      {/* Navigation Links */}
      <nav className=" flex items-center justify-between py-2 ">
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
      </nav>
      <div className=" w-full flex justify-center">
        <Link href="/">
          <Image src={logo} alt="logo" className="w-7 h-7" />
        </Link>
      </div>

      <div className="flex gap-3 py-2 " dir="ltr">
        <div className="flex  justify-evenly gap-2  w-2/4">
          <div aria-label="ProfileDropdown">
            <ProfileDropdown />
          </div>
          <div aria-label="ShoppingCard">
            <ShoppingCard></ShoppingCard>
          </div>
          <div aria-label="Search " className="relative">
            <Icon name="search" className="cursor-pointer" hover />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
