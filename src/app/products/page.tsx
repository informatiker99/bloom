"use client";
import React, { Suspense, useEffect, useState } from "react";
import { createClient } from "../lib/supabase/client";
import Image from "next/image";
import { useUser } from "@/context/UserContext";
import { useRouter } from "next/navigation";

const page = () => {
  const supabase = createClient();
  const [product, setProduct] = useState<any>([]);
  const getProducts = async () => {
    const { data, error } = await supabase.from("products").select("*");
    setProduct(data);
  };

  useEffect(() => {
    getProducts();
  }, []);

  const user = useUser();
  const router = useRouter();
  

  useEffect(() => {
    if (!user) {
      router.push("/");
    }
  }, [user, router]);
  if (!user) {
    return <p>Redirecting to login...</p>;
  }

  return (
    <div>
      {product?.map((item: any) => {
        return (
          <div
            className="w-1/6 p-2 border m-1 flex flex-col items-center"
            key={item.id}
          >
            <Image
              src={item?.image_url}
              width={200}
              height={200}
              alt="alt"
            ></Image>
            <div className="text-sm px-2 ">{item.description}</div>
            <p>{"قیمت :"}</p>
            <p>{item.price}</p>
            <p>{"وزن"}</p>

            <p>{item.weight}</p>
          </div>
        );
      })}
    </div>
  );
};

export default page;
