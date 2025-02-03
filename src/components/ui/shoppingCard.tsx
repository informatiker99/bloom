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
import CardItem from "./cardItem";
import { useRouter } from "next/navigation";
import Badge from "./badge";
import Loader from "./loader";

const ShoppingCard = () => {
  const router = useRouter();
  const [isUserLoggedIn, setIsUserLoggedIn] = useState<boolean | null>(null);
  const [shoppingCart, setShoppingCart] = useState<any[]>([]);
  const [shoppingCartCount, setShoppingCartCount] = useState<number>(0);
  const [userId, setUserId] = useState<string>("");
  const [loading, setLoading] = useState(true);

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
      .select("*", { count: "exact" })
      .eq("user_id", userId);

    if (error) {
      console.error("Error fetching shopping cart:", error);
      return;
    }

    const {
      data: customBlends,
      error: blendError,
      count: blendCount,
    } = await supabase
      .from("custom_blend")
      .select("*", { count: "exact" })
      .eq("user_id", userId);

    const shoppingCardWidthCustomBlend = [...data, ...customBlends]; // use spread syntax to copy the elements not the collection
    setShoppingCart(shoppingCardWidthCustomBlend || []);
    setShoppingCartCount(count + blendCount || 0);
    console.log(shoppingCardWidthCustomBlend);
    console.log(customBlends);
  };
  const fetchData = async () => {
    setLoading(true);
    const userId = await fetchUserId();

    if (userId) {
      setUserId(userId);
      setIsUserLoggedIn(true);
      await fetchShoppingCart(userId);
      setLoading(false);
    } else {
      setIsUserLoggedIn(false);
    }
  };

  // if (loading) {
  //   return <Loader size="sm" />;
  // }

  const handleCardUpdate = async () => {
    await fetchShoppingCart(userId);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    handleCardUpdate();
  }, [shoppingCartCount]);

  return (
    <Drawer>
      <DrawerTrigger className="relative">
        <Icon name="shopping-bag" />
        <Badge content={shoppingCartCount} className="bottom-3 left-4 " />
      </DrawerTrigger>

      {isUserLoggedIn && shoppingCart.length > 0 ? (
        <DrawerContent className="h-[70vh] flex flex-col ">
          <DrawerHeader>
            <DrawerTitle className="text-center">سبد خرید</DrawerTitle>
          </DrawerHeader>

          <DrawerDescription className=" overflow-y-auto px-4 py-2 flex flex-col md:flex-row gap-4">
            {shoppingCart.map((item, index) => (
              <CardItem
                key={`${item.id}-${index}`}
                cardInfo={item}
                userId={userId}
                onUpdate={handleCardUpdate}
              />
            ))}
          </DrawerDescription>

          <DrawerFooter className="p-4 flex flex-col items-center border-t border-gray-200">
            <Button
              className="md:w-1/2 w-full"
              onClick={() => router.push("/customerDashboard/basket")}
            >
              اتمام خرید و تسویه حساب
            </Button>
            <DrawerClose>
              <span className="hover:underline text-sm">ادامه خرید</span>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      ) : (
        <DrawerContent className="h-1/2 flex flex-col">
          <DrawerHeader>
            <DrawerTitle className="text-center">
              سبد خرید شما خالی است
            </DrawerTitle>
          </DrawerHeader>
          <DrawerFooter className="p-4 flex flex-col items-center">
            <DrawerClose>
              <span className="hover:underline text-sm">ادامه خرید</span>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      )}
    </Drawer>
  );
};

export default ShoppingCard;
