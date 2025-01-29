import Header from "@/components/header/header";
import CardList from "@/components/sections/cardList";
import Heading from "@/components/typography/heading";
import { Button } from "@/components/ui/button";
import Hero from "@/components/ui/hero";
import React from "react";
import hero2 from "../../public/hero2.webp";
import hero1 from "../../public/hero1.webp";
import Slogan from "@/components/sections/slogan";

import img1 from "../../public/slogan/Plan.png";
import img2 from "../../public/slogan/Roasting (1).png";
import img3 from "../../public/slogan/Source.webp";
import img4 from "../../public/slogan/cup.png";
import Link from "next/link";
import CoffeeCraft from "@/components/sections/coffeeCraft";

const page = () => {
  return (
    <div>
      <div>
        <Header></Header>
        <Hero imgSrc={hero1}></Hero>

        <div className="w-full grid grid-cols-2 md:grid-cols-4 justify-center py-11 bg-orange-50">
          <Slogan slogan="متن الکی در مورد چیزی" src={img1}></Slogan>
          <Slogan slogan="متن الکی در مورد چیزی" src={img2}></Slogan>
          <Slogan slogan="متن الکی در مورد چیزی" src={img3}></Slogan>
          <Slogan slogan="متن الکی در مورد چیزی" src={img4}></Slogan>
        </div>

        <div className="w-full flex md:py-6 md:px-8 py-3 px-4 font-bold">
          <Heading className="md:text-xl py-3">پر فروش ترین ها</Heading>
        </div>
        <CardList></CardList>
        <div className="w-full flex justify-center p-4 ">
          <Button variant={"ghost"} className="border ">
            مشاهده بیشتر
          </Button>
        </div>
        <div className="w-full flex flex-col items-center md:py-6 md:px-8 py-3 px-4 ">
          <Heading className="md:text-xl py-3 md:py-6 md:px-8 font-bold">
            ترکیب قهوه ات را بساز
          </Heading>
          <div>
            <Link href={"/"}>شروع کنید</Link>
            <CoffeeCraft></CoffeeCraft>
          </div>
        </div>
        <div className="py-10">
          <Hero imgSrc={hero2}></Hero>
        </div>
      </div>
    </div>
  );
};

export default page;
