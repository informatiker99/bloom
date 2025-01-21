import React from "react";
import logo from "../../../public/Logo (1).png";
import Image from "next/image";
import MobileSheetHeader from "@/components/ui/mobileSheetHeader";
import Link from "next/link";
import ProfileDropdown from "@/components/profile/profileDropdown";
import ShoppingCard from "@/components/ui/shoppingCard";
import Icon from "@/components/ui/icon";
import Header from "@/components/header/header";
const layout = ({ children }: { children: React.ReactNode }) => {
  const dashboardLinks = [
    { label: "سفارشات من ", id: 1, href: "" },
    { label: "پیگیری سفارشات ", id: 1, href: "" },
    { label: "علاقه مندی ها", id: 2, href: "" },
    { label: "اطلاعات فردی ", id: 3, href: "" },
    { label: "پشتیبانی", id: 4, href: "" },
  ];

  return (
    <div className="w-full flex flex-col items-center">
      {/* <header className="w-full grid grid-cols-3 items-center justify-between p-3 relative "> */}
        {/* Navigation Links */}
        {/* <nav className=" flex items-center justify-between py-2 "> */}
        {/* this menu is for mobile device */}
        {/* <MobileSheetHeader linkCollection={dashboardLinks} />
          <ul className="hidden md:flex">
            {dashboardLinks.map((linkItem) => (
              <li key={linkItem.id} className="cursor-pointer px-4">
                <Link href={linkItem.href}>{linkItem.label}</Link>
              </li>
            ))}
          </ul> */}
        {/* Logo */}
        {/* </nav> */}
        {/* <div className=" w-full flex justify-center">
          <Link href="/">
            <Image src={logo} alt="logo" className="size-7 md:size-9" />
          </Link>
        </div> */}

        {/* <div className="flex gap-3 py-2 " dir="ltr">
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
        </div> */}
        <Header></Header>
      {/* </header> */}

      {children}
    </div>
  );
};

export default layout;
