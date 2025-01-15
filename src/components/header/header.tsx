"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import logo from "../../../public/Logo (1).png";
import Icon from "../ui/icon";
import { useRouter } from "next/router";

const Header = () => {
  // const router = useRouter();

  const headerLinks = [
    { lable: "فروشگاه ", href: "/store", id: 1, icon: "" },
    { lable: "پرفروش ترین ها", href: "/bestsellers", id: 2, icon: "" },
    { lable: "مشترکین ", href: "/subscribers", id: 3, icon: "" },
    { lable: "درباره ما", href: "/aboutus", id: 4, icon: "" },
  ];

  const pushToSignin = () => {
    // if (router) {
    //   router.push("/signin");
    console.log('sadf');
    
    // }
  };

  return (
    <header className="w-full flex items-center justify-between p-3">
      <nav className="w-1/2  flex items-center justify-between py-2">
        <ul className="flex ">
          {headerLinks.map((linkItem) => {
            return (
              <li key={linkItem.id} className=" cursor-pointer px-4 ">
                <div className="">
                  <Link href={linkItem.href}>{linkItem.lable}</Link>
                </div>
              </li>
            );
          })}
        </ul>
        <div>
          <Link href={"/"}>
            <Image src={logo} alt="logo" className="size-7"></Image>
          </Link>
        </div>
      </nav>
      <div className="flex  w-1/2 py-2" dir="ltr">
        <div className="flex w-1/2 justify-evenly ">
          <div onClick={pushToSignin}>
            <Icon name="log-in" className="cursor-pointer " hover />
          </div>
          <div>
            <Icon name="shopping-bag" className="cursor-pointer " hover />
          </div>
          {/* <div>
            <Icon name="map-pinned" className="cursor-pointer " hover />
          </div> */}
          <div>
            <Icon name="search" className="cursor-pointer " hover />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
Header.displayName = "Header";
