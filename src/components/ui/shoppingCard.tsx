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
  const [isUserLoggedIn, setIsUserLoggedIn] = useState<boolean>(false);
  const [shoppingCart, setShoppingCart] = useState<any[]>([]);
  const [shoppingCartCount, setShoppingCartCount] = useState<number>(0);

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
      .select("*")
      .eq("user_id", userId);

    if (error) {
      console.error("Error fetching shopping cart:", error);
      return;
    }

    setShoppingCart(data || []);
    setShoppingCartCount(count || 0);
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
  }, []);

  return (
    <Drawer>
      <DrawerTrigger>
        <Icon name="shopping-bag" />
      </DrawerTrigger>

      {isUserLoggedIn && shoppingCart.length > 0 ? (
        <DrawerContent className="h-2/3 flex flex-col">
          <DrawerHeader>
            <DrawerTitle className="text-center">
              {shoppingCart.length == 0 ? "سبد خرید شما خالی است" : "سبد خرید"}
            </DrawerTitle>
          </DrawerHeader>

          <DrawerDescription className="flex-1 overflow-y-auto px-4 py-2 flex flex-col gap-4">
            {shoppingCart.map((item) => (
              <CardItem key={item.id} cardInfo={item} />
            ))}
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
          <DrawerTitle className="text-center">
            <Link href="/login">ورود به حساب کاربری</Link>
          </DrawerTitle>
        </DrawerContent>
      )}
    </Drawer>
  );
};

export default ShoppingCard;
