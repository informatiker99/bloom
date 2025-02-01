"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import headImage from "../../../../public/pexels-fakhribagirov-18434692.jpg";
import Heading from "@/components/typography/heading";
import {
  addToCart,
  cn,
  getAllProductsByBrand,
  getCoffeeBrands,
  getUserId,
} from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";
import { Button } from "@/components/ui/button";

const Brand = () => {
  const [selectedBrands, setSelectedBrands] = useState([]);
  const initialState = {
    brands: [],
    filteredProductItems: [],
  };
  const [state, setState] = useState(initialState);
  const { brands, filteredProductItems } = state;

  const handleFilter = (id) => {
    setSelectedBrands((prevSelected) => {
      if (prevSelected.includes(id)) {
        return prevSelected.filter((brandId) => brandId !== id); // Remove selection
      }
      return [...prevSelected, id]; // Add selection
    });
  };

  useEffect(() => {
    const fetchData = async () => {
      const supabase = await createClient();

      if (selectedBrands.length > 0) {
        const filteredProducts = await getAllProductsByBrand(
          supabase,
          selectedBrands
        );
        setState((prev) => ({
          ...prev,
          filteredProductItems: filteredProducts,
        }));
      }
    };

    fetchData();

    console.log(selectedBrands);
  }, [selectedBrands]);

  useEffect(() => {
    const fetchBrands = async () => {
      const supabase = createClient();
      const brands = await getCoffeeBrands(supabase);
      setState((prev) => ({ ...prev, brands }));
    };
    fetchBrands();
  }, []);

  const handleAddtoCart = async (brandItem) => {
    const supabase = await createClient();
    const userId = await getUserId();

    await addToCart(supabase, userId.id, brandItem.id, 1);
  };
  return (
    <div className="w-full flex flex-col items-center ">
      <div className="h-[30vh] w-full filter brightness-75">
        <Image
          src={headImage}
          alt="coffee-img"
          style={{
            height: "30vh",
            objectFit: "cover",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
      </div>
      <Heading className="text-start font-bold p-3 w-full text-lg">
        محصولات
      </Heading>
      <div className="flex items-center w-full justify-center flex-wrap">
        {brands.map((brandItem) => {
          const isSelected = selectedBrands.includes(brandItem.id);
          return (
            <div
              key={brandItem.id}
              className={cn(
                `border py-1 md:py-2 px-1.5 md:px-3 text-xs md:text-sm rounded-full cursor-pointer transition-all duration-300 m-0.5`,
                isSelected
                  ? "bg-black text-white"
                  : "hover:bg-black hover:text-white"
              )}
              onClick={() => handleFilter(brandItem.id)}
            >
              {brandItem.name}
            </div>
          );
        })}
      </div>
      <div className="w-full flex flex-col md:flex-row items-center gap-1 pt-5">
        {filteredProductItems.length > 0 &&
          filteredProductItems.map((product, index) => {
            return (
              <div
                key={index}
                className="flex md:flex-col-reverse md:items-center md:w-1/4 border border-bl-border p-2 w-full justify-between "
              >
                <div className="flex flex-col items-center py-1">
                  <h3 className="text-xs md:text-sm p-1 font-bold text-start">
                    {product.name}
                  </h3>
                  <span className="text-xs md:text-sm w-full text-start">
                    تومان {product.price}{" "}
                  </span>
                  <div className="pt-4">
                    <Button
                      size="sm"
                      onClick={(brandItem) => handleAddtoCart(brandItem)}
                    >
                      افزودن به سبد خرید
                    </Button>
                  </div>
                </div>
                <div className="p-0.5">
                  <Image
                    src={product.image_url}
                    width={130}
                    height={130}
                    alt="coffee-image"
                  ></Image>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Brand;
