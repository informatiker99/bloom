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
import * as motion from "motion/react-client";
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

  const renderMenu = (menuItems: any[]) => {
    return (
      <motion.ul
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.5 } }}
        exit={{ opacity: 0 }}
        className="w-full"
      >
        {menuItems.map((linkItem, index) => (
          <motion.ul
            className="py-3"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1, duration: 0.2 }}
            whileHover={{ scale: 1.05 }}
            key={linkItem.id}
            onClick={() => handleToggle(linkItem.id)}
          >
            <Link href={linkItem.href} className="flex items-center  ">
              {linkItem.label}
              {linkItem.children && (
                <Icon
                  name={
                    openMenus[linkItem.id] ? "chevron-down" : "chevron-left"
                  }
                />
              )}
            </Link>

            {linkItem.children && openMenus[linkItem.id] && (
              <ul>{renderMenu(linkItem.children)}</ul>
            )}
          </motion.ul>
        ))}
      </motion.ul>
    );
  };
  return (
    <Sheet>
      <SheetTrigger className="md:hidden py-2">
        <Icon name="menu" />
      </SheetTrigger>
      <SheetContent className="flex flex-col items-start">
        <SheetHeader>
          <SheetDescription className="w-full flex flex-col items-start pt-8">
            <nav className="text-right">
              <ul className="flex flex-col items-center">
                {renderMenu(headerLinks)}
              </ul>
            </nav>
          </SheetDescription>
        </SheetHeader>
      </SheetContent>
    </Sheet>
  );
};

export default MobileSheetHeader;
