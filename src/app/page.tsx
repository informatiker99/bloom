import Header from "@/components/header/header";
import CardList from "@/components/sections/cardList";
import Heading from "@/components/typography/heading";
import { Button } from "@/components/ui/button";
import Hero from "@/components/ui/hero";
import React from "react";
import hero2 from "../../public/hero2.webp";
import hero1 from "../../public/hero1.webp";
const page = () => {
  return (
    <div>
      <div>
        <Header></Header>
        <Hero imgSrc={hero1}></Hero>
        <div className="w-full flex md:py-6 md:px-8 py-3 px-4 font-bold">
          <Heading className="md:text-xl py-3">پر فروش ترین ها</Heading>
        </div>
        <CardList></CardList>
        <div className="w-full flex justify-center p-4 ">
          <Button variant={"ghost"} className="border ">
            مشاهده بیشتر
          </Button>
        </div>
        <div className="py-10">
          <Hero imgSrc={hero2}></Hero>
        </div>
      </div>
    </div>
  );
};

export default page;
