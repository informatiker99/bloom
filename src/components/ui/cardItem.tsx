"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Button } from "./button";
import Icon from "./icon";
import { createClient } from "@/utils/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Loader from "./loader";

const CardItem = ({ cardInfo }: any) => {
  const { toast } = useToast();
  const [productImage, setProductImage] = useState<string>("");

  const handleDeleteItem = async () => {
    const supabase = await createClient();
    const { error, data, status } = await supabase
      .from("shopping_cart")
      .delete()
      .eq("id", cardInfo.id);
    if (status == 214) {
      toast({
        title: "آیتم مورد نظر حذف گردید",
        description: "",
      });
    }
  };

  const getProductImage = async () => {
    const supabase = await createClient();
    const { data } = await supabase
      .from("products")
      .select("image_url")
      .eq("id", cardInfo.product_id);
    if (data && data.length > 0) {
      setProductImage(data[0].image_url);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await getProductImage();
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-col items-center border gap-2 rounded-lg p-1 justify-center ">
      <div className="flex flex-col gap-2">
        {productImage ? (
          <Image
            src={productImage}
            alt="image"
            width={200}
            height={200}
            className="w-full rounded-lg"
          ></Image>
        ) : (
          <Loader />
        )}
        {/* <div className="w-full">{cardInfo.}</div> */}
        <div className="flex w-full justify-evenly gap-2">
          <div className="flex gap-3 items-center ">
            <Button variant={"secondary"}>+</Button>
            <p>مقدار</p>
            <p>{cardInfo.quantity}</p>
            <Button variant={"secondary"}>-</Button>
          </div>
          <div>
            <Button variant={"secondary"} onClick={handleDeleteItem}>
              <Icon name="trash"></Icon>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardItem;
