"use client";
import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet";
import Icon from "./icon";
import Link from "next/link";

const MobileSheetHeader = () => {
  const headerLinks = [
    {
      label: "فروشگاه",
      href: "",
      id: 1,
      children: [
        { label: "قهوه", href: "/coffee", id: 1 },
        { label: "ملزومات درم آوری", href: "/equipment", id: 2 },
        { label: "فروش عمده و سازمانی", href: "/coffee", id: 3 },
      ],
    },
    { label: "پرفروش ترین ها", href: "/bestsellers", id: 2 },
    { label: "مشترکین", href: "/subscribers", id: 3 },
    { label: "درباره ما", href: "/aboutus", id: 4 },
  ];

  const [openMenus, setOpenMenus] = useState<{ [key: number]: boolean }>({});
  const handleToggle = (id: number) => {
    setOpenMenus((prev) => ({
      ...prev,
      [id]: !prev[id], // Toggle the menu's open state
    }));
  };
  const renderMenu = (menuItems: any) => {
    return (
      <>
        {menuItems.map((linkItem: any) => {
          if (linkItem.children && openMenus[linkItem.id]) {
            return (
              <ul>
                <li>{renderMenu(linkItem.children)}</li>
              </ul>
            );
          }
          return (
            <li
              key={linkItem.id}
              onClick={() => handleToggle(linkItem.id)}
              className="cursor-pointer  py-2 flex justify-start w-full"
            >
              <Link href={linkItem.href}>{linkItem.label}</Link>
            </li>
          );
        })}
      </>
    );
  };

  return (
    <Sheet>
      <SheetTrigger className="md:hidden py-2">
        <Icon name="menu" />
      </SheetTrigger>
      <SheetContent className="flex flex-col items-start">
        <SheetHeader>
          <SheetDescription className="w-full flex flex-col items-start">
            <nav className="text-right">
              <ul className="flex flex-col items-center">
                {renderMenu(headerLinks)} {/* Render the headerLinks */}
              </ul>
            </nav>
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};

export default MobileSheetHeader;
