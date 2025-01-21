"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "../../../public/Logo (1).png";
import Icon from "../ui/icon";
import ShoppingCard from "../ui/shoppingCard";

import ProfileDropdown from "../profile/profileDropdown";
import MobileSheetHeader from "../ui/mobileSheetHeader";
import MenuGenerator from "./menuGenerator";

const Header = () => {
  const headerLinks = [
    { label: "فروشگاه", href: "/store", id: 1, icon: "coffee" },
    { label: "پرفروش ترین ها", href: "/bestsellers", id: 2, icon: "" },
    { label: "مشترکین", href: "/subscribers", id: 3, icon: "" },
    { label: "درباره ما", href: "/aboutus", id: 4, icon: "" },
  ];

  const headerLinksInMobileSheet = [
    {
      label: "فروشگاه",
      href: "",
      id: 1,
      children: [
        {
          label: "قهوه",
          href: "",
          id: 2,
          children: [
            {
              label: "بر اساس برند",
              href: "/coffee-brands",
              id: 3,
            },
            {
              label: "تک خاستگاه",
              href: "/coffee-singleOrigin",
              id: 4,
            },
          ],
        },
        { label: "ملزومات درم آوری", href: "/equipment", id: 5 },
        { label: "فروش عمده و سازمانی", href: "/coffee", id: 6 },
      ],
    },
    {
      label: "پرفروش ترین ها",
      href: "/bestsellers",
      id: 7,
      icon: "badge-percent",
    },
    { label: "مشترکین", href: "/subscribers", id: 8 },
    { label: "درباره ما", href: "/aboutus", id: 9 },
  ];

  return (
    <header className="w-full grid grid-cols-3 items-center justify-between p-3 relative ">
      {/* Navigation Links */}
      <nav className=" flex items-center justify-between py-2 ">
        {/* <Icon name={"menu"} className="md:hidden" /> */}
        <MobileSheetHeader linkCollection={headerLinksInMobileSheet} />
        <ul className="hidden md:flex">
          {headerLinks.map((linkItem) => (
            <li key={linkItem.id} className="cursor-pointer px-4">
              <Link href={linkItem.href}>{linkItem.label}</Link>
            </li>
          ))}
        </ul>
        {/* <MenuGenerator></MenuGenerator> */}
        {/* Logo */}
      </nav>
      <div className=" w-full flex justify-center">
        <Link href="/">
          <Image src={logo} alt="logo" className="size-7 md:size-9" />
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
