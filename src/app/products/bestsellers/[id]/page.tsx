"use client";
import { Button } from "@/components/ui/button";
import { addToCart, getUserId, incrementItem } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import espresso from "../../../../../public/coffee-machine.png";
type Product = {
  category_id: string; // UUID for the category
  created_at: string; // ISO timestamp
  description: string; // Description in Persian
  id: string; // UUID for the product
  image_url: string; // URL for the product image
  name: string; // Name of the product in Persian
  price: number; // Price of the product
  stock: number; // Available stock quantity
  weight: string; // Weight of the product as a string
};

const page = () => {
  const productId = useSearchParams().get("productId");
  const initialState = {
    productItem: {} as Product,
    loading: false,
    itemCount: 1,
  };
  const [state, setState] = useState(initialState);
  const { productItem, loading, itemCount } = state;

  // const fetchProduct = async () => {
  //   try {
  //     const supabase = await createClient();
  //     const product = await getProductById(supabase, productId);
  //     setState((prev) => ({ ...prev, productItem: product }));
  //     console.log(product);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // };

  useEffect(() => {
    const fetchData = async () => {
      // await fetchProduct();
    };
    fetchData();
  }, []);

  const handleIncrement = async () => {
    try {
      const supabase = createClient(); // Initialize the Supabase client
      const userId = await getUserId(); // Fetch the user ID

      // Call addToCart with correct argument order: userId first, productId second
      const result = await addToCart(
        supabase,
        userId.id, // Pass user ID first
        productItem.id, // Pass product ID second
        itemCount // Pass the quantity
      );

      console.log("Cart updated successfully:", result);
    } catch (err) {
      console.error("Failed to increment item count:", err.message);
    }
  };
  return (
    <div className=" w-full gird grid-cols-1 md:grid-cols-2">
      <div>
        <div className="w-full flex justify-center relative border">
          <Image
            src={productItem?.image_url}
            alt="coffee-image"
            width={200}
            height={200}
          />
        </div>
        <div className="w-full flex flex-col ">
          <p className="text-sm">مناسب برای عصار ه گیری</p>
          <Image src={espresso} width={40} height={40} alt="image"></Image>
        </div>
        <div className="flex items-center ">
          <Button
            size="sm"
            variant="link"
            onClick={() =>
              setState((prev) => ({ ...prev, itemCount: itemCount + 1 }))
            }
          >
            +
          </Button>
          <span className="px-2 ">{itemCount}</span>
          <Button
            size="sm"
            variant="link"
            onClick={() =>
              setState((prev) => ({
                ...prev,
                itemCount: itemCount > 1 ? itemCount - 1 : 1,
              }))
            }
          >
            -
          </Button>
          <Button onClick={() => handleIncrement()}>افزودن به سبد خرید</Button>
        </div>
      </div>
      <div className="w-full flex p-2">
        <p className="text-sm">{productItem.description}</p>
      </div>
    </div>
  );
};

export default page;
