import { createClient } from "@/utils/supabase/client";
import Image from "next/image";
import React from "react";
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: string;
  image_url: string;
  created_at: string; // If you plan to handle this as a Date object, you can use `Date` instead.
  weight: string[]; // An array of strings for weights.
};

const CardList = async () => {
  const supabase = await createClient();
  const allProducts = (await supabase.from("products").select("*")).data;
  console.log(allProducts);

  if (allProducts?.length == 0) return;

  return (
    <div className="flex w-full">
      {allProducts?.map((product: Product) => {
        return (
          <div className="w-full md:w-1/3 flex flex-col items-center relative">
            <div>
              <Image
                alt="coffee"
                src={product?.image_url}
                className="w-full object-cover"
                fill
              ></Image>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CardList;
