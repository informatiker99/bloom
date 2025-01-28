"use client";
import Image from "next/image";
import espresso from "../../../../../public/coffee-machine.png";
import { Button } from "@/components/ui/button";
import { getProductByid, getUserId } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/icon";

type Product = {
  category_id: string;
  created_at: string;
  description: string;
  id: string;
  image_url: string;
  name: string;
  price: number;
  stock: number;
  weight: string;
};

export default function Page() {
  const searchParams = useSearchParams();
  const productId = searchParams.get("id");
  const initialState = {
    productItem: {} as Product,
    itemCount: 1 as number,
  };
  const [state, setState] = useState(initialState);
  const { productItem, itemCount } = state;

  console.log(productId);
  const fetchProduct = async () => {
    try {
      const supabase = await createClient();
      const res = await getProductByid(supabase, productId);
      console.log(res);
      setState((prev) => ({ ...prev, productItem: res }));
    } catch (error) {}
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const handleIncrement = () => {};
  return (
    <div className="w-full p-4 ">
      <div className="w-full grid grid-cols-1 md:grid-cols-2">
        <div>
          <div className="flex justify-center relative border">
            <Image
              src={productItem?.image_url}
              alt="coffee-image"
              width={200}
              height={200}
            />
          </div>
          <div className="w-full flex flex-col p-4 gap-2">
            <p className="text-xs md:text-sm ">مناسب برای دستگاه های </p>
            {/* <Image src={espresso} width={40} height={40} alt="image" /> */}
            <p className="text-xs md:text-sm text-bl-card-heading">موکاپات </p>
            <p className="text-xs md:text-sm text-bl-card-heading">
              قهوه ساز خانگی
            </p>
            <p className="text-xs md:text-sm text-bl-card-heading">
              قهوه سار فرنچ پرس
            </p>
          </div>
        </div>
        <div className="w-full flex py-2 px-5 items-center ">
          <p className="text-sm">{productItem.description}</p>
        </div>
      </div>
      <div className="flex flex-col md:flex-row items-center gap-2">
        <Button>افزودن به سبد خرید</Button>
        <div className="flex items-center">
          <Button variant="ghost" size="sm" onClick={() => handleIncrement()}>
            <Icon name="plus"></Icon>
          </Button>
          <span className="p-2 border">{itemCount}</span>
          <Button variant="ghost" size="sm" onClick={() => handleIncrement()}>
            <Icon name="minus"></Icon>
          </Button>
        </div>
      </div>
    </div>
  );
}
