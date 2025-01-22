"use client";
import { createClient } from "@/utils/supabase/client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import Heading from "../typography/heading";
import { Button } from "../ui/button";
import Loader from "../ui/loader";
import { useToast } from "@/hooks/use-toast";
type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: string;
  image_url: string;
  created_at: string; // If you plan to handle this as a Date object, you can use `Date` instead.
  weight: any; // An array of strings for weights.
};

const CardList = () => {
  const [data, setData] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const fetchCards = async () => {
    try {
      const supabase = await createClient();
      const { data: allProducts } = await supabase.from("products").select("*");
      setData(allProducts || []);
      if (data.length === 0) {
        return;
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  if (data.length === 0) {
    return;
  }
  // retrive the userId to insert items in database that belongs to spicific person
  const getUserId = async (): Promise<string | null> => {
    const supabase = await createClient();
    const { data: userInfo } = await supabase.auth.getUser();
    const { data: userId } = (await supabase
      .from("users")
      .select("id")
      .eq("auth_id", userInfo.user?.id)) as any;

    return userId?.[0]?.id || null;
  };

  const addToCard = async (product: Product) => {
    setLoading(true);
    const supabase = await createClient();
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData?.user) {
      return;
    }

    const authId = authData.user.id;
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("id")
      .eq("auth_id", authId)
      .limit(1) // Ensure no multi-row errors
      .single(); // Safe because we use limit(1)
    if (userError || !userData) {
      return;
    }
    const userId = userData.id;

    const { data: cartItem, error: cartError } = await supabase
      .from("shopping_cart")
      .select("id, quantity")
      .eq("user_id", userId)
      .limit(1) // Ensure no multi-row errors
      .single(); // Safe because we use limit(1)

    if (cartError && cartError.details !== "No rows found") {
      return;
    }

    if (cartItem) {
      // Step 4: Increment quantity if item exists
      const { error: updateError } = await supabase
        .from("shopping_cart")
        .update({ quantity: cartItem.quantity + 1 }) // Increment by 1
        .eq("id", cartItem.id);
      setLoading(false);

      if (updateError) {
        return;
      } else {
        toast({
          title: "سبد خرید به روزرسانی شد",
          variant: "success",
        });
      }
    }
    // const userId = await getUserId();
    // if (userId) {
    //   const { data, error } = await supabase
    //     .from("shopping_cart")
    //     .insert([{ product_id: product.id, user_id: userId, quantity: 1 }])
    //     .select();
    //   if (!error) {
    //     toast({
    //       title: "سبد خرید به روزرسانی شد",
    //       variant: "success",
    //     });
    //   }
    // }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 p-4">
      {data.map((product: Product) => {
        return (
          <div
            key={product.id}
            className="w-full flex flex-wrap flex-col  items-center justify-center  "
          >
            <div className=" flex flex-col items-center  hover:bg-gray-50 w-full p-4 pt-0 bg-bl-card-bg min-h-96">
              {product.image_url ? (
                <Image
                  alt="coffee"
                  src={product.image_url || ""}
                  className="w-full object-cover"
                  width={200}
                  height={200}
                ></Image>
              ) : (
                <Loader />
              )}
              <div className="w-full flex justify-start py-2">
                <div className="bg-orange-400 text-white text-xs md:text-sm rounded-l-full py-0.5 px-2 text-center ">
                  {product.weight}گرمی
                </div>
              </div>
              <div className="w-full flex justify-start py-2">
                <Heading className="text-sm font-bold ">{product.name}</Heading>
              </div>
              <div className="text-bl-card-p ">
                <p className="text-sm">{product.description}</p>
              </div>
              <div className="flex w-full justify-between py-2 px-4 flex-col md:flex-row gap-2">
                <Button size={"sm"} onClick={() => addToCard(product)}>
                  افزدن به سبد خرید
                </Button>
                <Button size={"sm"} variant={"link"}>
                  اطلاعات بیشتر
                </Button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default CardList;
