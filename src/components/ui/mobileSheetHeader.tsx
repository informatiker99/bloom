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
    { label: "پرفروش ترین ها", href: "/bestsellers", id: 7 },
    { label: "مشترکین", href: "/subscribers", id: 8 },
    { label: "درباره ما", href: "/aboutus", id: 9 },
  ];

  const [openMenus, setOpenMenus] = useState<{ [key: number]: boolean }>({});

  const handleToggle = (id: number) => {
    setOpenMenus((prev) => ({
      ...prev,
      [id]: !prev[id], // Toggle the current menu based on its ID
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
            key={linkItem.id}
            // onClick={() => handleToggle(linkItem.id)}
          >
            <div
              onClick={() => handleToggle(linkItem.id)}
              className="flex items-center"
            >
              <Link href={linkItem.href} className="flex items-center">
                {linkItem.label}
                {linkItem.children && (
                  <Icon
                    name={
                      openMenus[linkItem.id] ? "chevron-down" : "chevron-left"
                    }
                  />
                )}
              </Link>
            </div>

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
