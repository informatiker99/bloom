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
import { useRouter } from "next/navigation";
import Badge from "./badge";

const ShoppingCard = () => {
  const router = useRouter();
  const [isUserLoggedIn, setIsUserLoggedIn] = useState<boolean | null>(null);
  const [shoppingCart, setShoppingCart] = useState<any[]>([]);
  const [shoppingCartCount, setShoppingCartCount] = useState<number>(0);
  const [userId, setUserId] = useState("");

  const fetchUserId = async (): Promise<string | null> => {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();

    if (error) {
      console.error("Error fetching user:", error);
      return null;
    }

    if (data.user?.id) {
      const { data: userId, error: userIdError } = await supabase
        .from("users")
        .select("id")
        .eq("auth_id", data.user.id)
        .single();
      setUserId(data.user?.id);
      if (userIdError) {
        console.error("Error fetching user ID:", userIdError);
        return null;
      }

      return userId?.id || null;
    }

    return null;
  };

  const fetchShoppingCart = async (userId: string) => {
    const supabase = await createClient();
    const { data, error, count } = await supabase
      .from("shopping_cart")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId);

    if (error) {
      console.error("Error fetching shopping cart:", error);
      return;
    }

    setShoppingCart(data || []);
    setShoppingCartCount(count as number);
  };

  const fetchData = async () => {
    const userId = await fetchUserId();

    if (userId) {
      setIsUserLoggedIn(true);
      await fetchShoppingCart(userId);
    } else {
      setIsUserLoggedIn(false);
    }
  };

  useEffect(() => {
    fetchData();
    console.log(shoppingCartCount);
  }, []);

  return (
    <Drawer>
      <DrawerTrigger className="relative">
        <Icon name="shopping-bag" />
        <Badge content={shoppingCartCount} className="bottom-3 left-4 " />
      </DrawerTrigger>

      {isUserLoggedIn && shoppingCart.length > 0 ? (
        <DrawerContent className="h-2/3 flex flex-col">
          <DrawerHeader>
            <DrawerTitle className="text-center">
              {shoppingCart.length == 0 ? "سبد خرید شما خالی است" : "سبد خرید"}
            </DrawerTitle>
          </DrawerHeader>

          <DrawerDescription className="flex-1 overflow-y-auto px-4 py-2 flex flex-col md:flex-row gap-4">
            {shoppingCart.map((item) => (
              <CardItem key={item.id} cardInfo={item} userId={userId} />
            ))}
          </DrawerDescription>

          <DrawerFooter className="p-4 flex flex-col items-center border-t border-gray-200">
            {/* <div className="flex "> */}
            <Button
              className="w-full "
              onClick={() => router.push("/customerDashboard/basket")}
            >
              اتمام خرید و تسویه حساب
            </Button>
            {/* </div> */}
            <DrawerClose>
              <span className="hover:underline text-sm">ادامه خرید</span>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      ) : (
        <DrawerContent className="h-1/3 flex flex-col">
          <DrawerTitle className="text-center">
            <Link href="/login">ورود به حساب کاربری</Link>
          </DrawerTitle>
        </DrawerContent>
      )}
    </Drawer>
  );
};

export default ShoppingCard;
