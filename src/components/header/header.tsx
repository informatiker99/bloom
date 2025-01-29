"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "../../../public/Logo (1).png";
import Icon from "../ui/icon";
import ShoppingCard from "../ui/shoppingCard";

import ProfileDropdown from "../profile/profileDropdown";
import MobileSheetHeader from "../ui/mobileSheetHeader";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";

const RecursiveNavigationBar = ({ menuItems }: { menuItems: any[] }) => {
  const renderMenu = (items: any[]) => {
    return items.map((item) => (
      <NavigationMenuItem key={item.id} className="relative w-full " >
        {item.children ? (
          <>
            {/* Parent Item with Dropdown */}
            <NavigationMenuTrigger className="bg-bl-porcelain-White">{item.label}</NavigationMenuTrigger>
            <NavigationMenuContent className="p-4 shadow-md rounded-md min-w-[300px] w-auto absolute z-10 mt-2">
              <ul className="space-y-2 py-2 text-start" dir="rtl">{renderMenu(item.children)}</ul>
            </NavigationMenuContent>
          </>
        ) : (
          /* Simple Link for Items Without Children */
          <NavigationMenuLink asChild className="w-full">
            <Link
              href={item.href}
              className="text-sm font-medium hover:text-blue-500 w-full block py-2"
            >
              {item.label}
            </Link>
          </NavigationMenuLink>
        )}
      </NavigationMenuItem>
    ));
  };

  return (
    <NavigationMenu dir="rtl" className="w-full hidden lg:flex">
      <NavigationMenuList>{renderMenu(menuItems)}</NavigationMenuList>
    </NavigationMenu>
  );
};

const Header = () => {
  const headerLinks = [
    {
      label: "فروشگاه",
      href: "",
      id: 1,
      children: [
        {
          label: "دستگاه های صنعتی و خانگی",
          href: "/products/coffee-machines",
          id: 6,
        },

        { label: "ملزومات درم آوری", href: "/products/brewing-tools", id: 7 },
        { label: "فروش عمده و سازمانی", href: "/products/wholesale", id: 8 },
      ],
    },
    {
      label: "قهوه",
      href: "/",
      id: 9,
      icon: "",
      children: [
        {
          label: "بر اساس برند",
          href: "/products/brands",
          id: 3,
        },
        {
          label: "تک خاستگاه",
          href: "/products/single-origin",
          id: 4,
        },
        {
          label: "ترکیبی",
          href: "/products/blends",
          id: 5,
        },
      ],
    },
    {
      label: "پرفروش ترین ها",
      href: "/products/bestsellers",
      id: 9,
      icon: "",
    },
    { label: "مشترکین", href: "/subscribers", id: 10 },
    { label: "درباره ما", href: "/aboutus", id: 11 },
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
              href: "/products/brands",
              id: 3,
            },
            {
              label: "تک خاستگاه",
              href: "/products/singleOrigin",
              id: 4,
            },
            {
              label: "ترکیبی",
              href: "/products/blends",
              id: 5,
            },
          ],
        },
        {
          label: "دستگاه های صنعتی و خانگی",
          href: "/products/coffeeMachines",
          id: 6,
        },

        { label: "ملزومات درم آوری", href: "/products/brewingTools", id: 7 },
        { label: "فروش عمده و سازمانی", href: "/products/wholesale", id: 8 },
      ],
    },
    {
      label: "پرفروش ترین ها",
      href: "/products/bestsellers",
      id: 9,
      icon: "",
    },
    { label: "مشترکین", href: "/subscribers", id: 10 },
    { label: "درباره ما", href: "/aboutus", id: 11 },
  ];

  return (
    <header className="w-full grid grid-cols-3 items-center justify-between p-0.5 md:p-3 relative bg-bl-porcelain-White border-b ">
      <nav className=" flex items-center justify-between py-1 w-full">
        <MobileSheetHeader linkCollection={headerLinksInMobileSheet} />
        {/* <ul className="hidden md:flex">
          {headerLinks.map((linkItem) => (
            <li key={linkItem.id} className="cursor-pointer px-4">
              <Link href={linkItem.href}>{linkItem.label}</Link>
            </li>
          ))}
        </ul> */}
        <RecursiveNavigationBar menuItems={headerLinks} />
        {/* Logo */}
      </nav>
      <div className=" w-full flex justify-center">
        <Link href="/">
          <Image
            src={logo}
            alt="logo"
            className="size-7 md:size-9 hover:opacity-80"
          />
        </Link>
      </div>

      <div className="flex gap-3 py-2 ml-2" dir="ltr">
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
