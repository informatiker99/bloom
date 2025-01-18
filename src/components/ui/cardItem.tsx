import Image from "next/image";
import React from "react";
import { Button } from "./button";
import Icon from "./icon";
import { createClient } from "@/utils/supabase/client";
import { useToast } from "@/hooks/use-toast";

const CardItem = ({ cardInfo }: any) => {
  console.log(cardInfo.id);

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
    console.log(status);
  };
  const { toast } = useToast();
  return (
    <div className="flex flex-col items-center border gap-2 rounded-lg p-1 justify-center">
      <div className="flex flex-col gap-2">
        <Image
          src={cardInfo?.image_url ? cardInfo?.image_url : ""}
          alt="image"
          width={200}
          height={200}
          className="w-full rounded-lg"
        ></Image>
        <div className="w-full">{/* {cardInfo.} */}</div>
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
