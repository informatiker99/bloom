"use client";
import React, { useEffect, useState } from "react";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { Button } from "./button";
import Icon from "./icon";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import CardItem from "./cardItem";

const ShoppingCard = () => {
  const [isuserLogin, setIsUserLogin] = useState<any>(null);
  const [shoppingCard, setShoppingCard] = useState<any>([]);
  const [shoppingCardCount, setShoppingCardCount] = useState<number | null>(0);
  const [tableUserId, setTableUserId] = useState<any>();

  // if (data.user?.id) {
  //   const {
  //     data: shopping_cart,
  //     error,
  //     count,
  //   } = await supabase
  //     .from("shopping_cart")
  //     .select("*")
  //     .eq("user_id", data.user?.id);
  //   console.log(shopping_cart);
  // }

  const checkUserExists = async () => {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (data.user?.id) {
      const { data: userId } = await supabase
        .from("users")
        .select("id")
        .eq("auth_id", data.user?.id);
      setUserId(userId);
      console.log(userId);

      setIsUserLogin(data.user?.id);
      return data.user?.id;
    } else {
      return null;
    }
  };

  const getOrderItems = async () => {
    const supabase = await createClient();
    const userId = await checkUserExists();

    if (userId) {
      const { data, error, count } = await supabase
        .from("shopping_cart")
        .select("*")
        .eq("user_id", userId);
      console.log(data);
    }
  };

  const fetchData = async () => {
    await checkUserExists();
    await getOrderItems();
  };
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Drawer>
      <DrawerTrigger>
        <Icon name="shopping-bag" />
      </DrawerTrigger>
      {isuserLogin?.length! > 0 && shoppingCard.length > 0 ? (
        <DrawerContent className="h-2/3 flex flex-col">
          <DrawerHeader>
            <DrawerTitle className="text-center">
              {shoppingCardCount == 0 ? "سبد خرید شما خالی است" : "سبد خرید"}
            </DrawerTitle>
          </DrawerHeader>
          <DrawerDescription
            className="flex-1 overflow-y-auto px-4 py-2 flex md:flex-row md:flex-initial" // Enables scrolling
          >
            {shoppingCard.length > 0
              ? shoppingCard?.map((orderItem: any) => (
                  <div
                    key={orderItem.id}
                    className="flex flex-col gap-2 p-2 md:flex-row"
                  >
                    <CardItem cardInfo={orderItem} />
                  </div>
                ))
              : "سبد خرید شما خالی است"}
          </DrawerDescription>
          <DrawerFooter className="p-4 border-t border-gray-200">
            <Button>اتمام خرید و تسویه حساب</Button>
            <DrawerClose>
              <Button variant="link">ادامه خرید</Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      ) : (
        <DrawerContent>
          <DrawerTitle>
            <Link href={"/login"}></Link>
          </DrawerTitle>
        </DrawerContent>
      )}
    </Drawer>
  );
};

export default ShoppingCard;
