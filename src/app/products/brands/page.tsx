"use client";
import Image from "next/image";
import React, { useState } from "react";
import headImage from "../../../../public/pexels-fakhribagirov-18434692.jpg";
import Heading from "@/components/typography/heading";
import { cn } from "@/lib/utils";
const Brand = () => {
  const brands = [
    { label: "استارباکس", id: 1 },
    { label: "جیکوبز", id: 2 },
    { label: "نستله", id: 3 },
    { label: "ایلی", id: 4 },
    { label: "تورابیکا", id: 5 },
    { label: "لاواتزا", id: 6 },
    { label: "لاواتزا", id: 7 },
  ];
  // const [toggleFilterItem, setToggleFilterItem] = useState(false);
  const handleFilter = () => {};
  return (
    <div className="w-full flex flex-col items-center filter  brightness-75">
      <div className="h-[30vh] w-full">
        <Image
          src={headImage}
          alt="coffee-img"
          style={{
            height: "30vh",
            objectFit: "cover",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        ></Image>
      </div>
      <Heading className="text-start font-bold p-3 w-full text-lg">
        محصولات
      </Heading>
      <div className="flex items-center w-full justify-center flex-wrap">
        {brands.map((brandItem, index) => {
          return (
            <div
              key={index}
              className={cn(
                `border py-1 md:py-2 px-1.5 md:px-3 text-xs md:text-sm rounded-full hover:bg-sky-400 hover:text-white cursor-pointer transition-all duration-300 mx-0.5 `,
              )}
              onClick={handleFilter}
            >
              {brandItem.label}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Brand;
