"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation"; // Updated for App Router
import React, { useRef, useState } from "react";
import logo from "../../../public/Logo (1).png";
import Icon from "../ui/icon";
import { motion } from "motion/react";
import UseClickOutside from "@/hooks/useClickOutside";
import ShoppingCard from "../ui/shoppingCard";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { signOutAction } from "@/serverActions/actions";

const Header = () => {
  const router = useRouter();
  const [CardShow, setCardShow] = useState(false);
  const headerLinks = [
    { label: "فروشگاه", href: "/store", id: 1 },
    { label: "پرفروش ترین ها", href: "/bestsellers", id: 2 },
    { label: "مشترکین", href: "/subscribers", id: 3 },
    { label: "درباره ما", href: "/aboutus", id: 4 },
  ];

  const pushToSignin = () => {
    if (router) {
      router.push("/login");
    }
  };

  const handleShopping = () => {
    console.log("ddsdf");
    setCardShow((prev) => !prev);
  };
  const cardRef = useRef(null);

  UseClickOutside(cardRef, () => setCardShow(false));

  const handleSignOut = async () => {
    await signOutAction();
    console.log("sdf");

  };
  return (
    <header className="w-full flex items-center justify-between p-3 relative ">
      {/* Navigation Links */}
      <nav className="w-1/2 flex items-center justify-between py-2">
        <Icon name={"menu"} className="md:hidden" />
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
        <div className="flex w-1/2 justify-evenly">
          <div
            //  onClick={pushToSignin}
            aria-label="Sign In"
          >
            <DropdownMenu>
              <DropdownMenuTrigger>
                <Icon name="user" className="cursor-pointer" hover />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {/* <DropdownMenuSeparator /> */}
                <DropdownMenuItem>پنل کاربری</DropdownMenuItem>
                <DropdownMenuItem onClick={handleSignOut}>
                  خروج
                </DropdownMenuItem>
                {/* <DropdownMenuItem>Team</DropdownMenuItem> */}
                {/* <DropdownMenuItem>Subscription</DropdownMenuItem> */}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <div aria-label="Shopping Bag">
            {/* <Icon name="shopping-bag" className="cursor-pointer" hover /> */}
            <ShoppingCard></ShoppingCard>
          </div>
          <div aria-label="Search">
            <Icon name="search" className="cursor-pointer" hover />
          </div>
        </div>
      </div>

      {CardShow && (
        <motion.div
          ref={cardRef}
          exit={{ y: 50, opacity: 0 }}
          initial={{ y: -50, opacity: 0 }} // Start slightly above (-50px) and invisible
          animate={{ y: 0, opacity: 1 }} // Move to normal position with full opacity
          transition={{ duration: 0.1, ease: "easeInOut" }} // Smooth transition over 1 second
          className="w-full md:w-1/2 lg:w-1/3 bg-blue-500 absolute text-white p-6 rounded shadow-md left-0 "
        >
          Lorem ipsum dolor sit amet, consectetur adipisicing elit. Numquam,
          sint. Lorem ipsum dolor sit amet consectetur adipisicing elit.
          Necessitatibus quibusdam, fugit nemo animi incidunt ipsam odio cumque
          maxime? Aliquam, omnis! Saepe facere officiis dolorem maxime et vitae
          dicta sit ratione.
        </motion.div>
      )}
    </header>
  );
};

export default Header;
