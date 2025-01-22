import Header from "@/components/header/header";
import CardList from "@/components/sections/cardList";
import Heading from "@/components/typography/heading";
import Hero from "@/components/ui/hero";
import Loader from "@/components/ui/loader";
import React from "react";

const page = () => {
  return (
    <div>
      <div>
        <Header></Header>
        <Hero></Hero>
        <div className="w-full flex md:py-6 md:px-8 py-3 px-4 font-bold">
          <Heading className="md:text-xl">پر فروش ترین ها</Heading>
        </div>
        <CardList></CardList>
      </div>
    </div>
  );
};

export default page;
