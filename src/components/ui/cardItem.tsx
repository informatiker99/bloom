"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { Button } from "./button";
import Icon from "./icon";
import { createClient } from "@/utils/supabase/client";
import { useToast } from "@/hooks/use-toast";
import Loader from "./loader";
import { getUserId } from "@/lib/utils";

const CardItem = ({ cardInfo }: any) => {
  const { toast } = useToast();
  const [productImage, setProductImage] = useState<string>("");
  const [{ inc, dec, del }, setLoading] = useState({
    inc: false,
    dec: false,
    del: false,
  });

  const handleDeleteItem = async () => {
    setLoading((prev) => ({ ...prev, del: true }));
    const supabase = await createClient();

    try {
      const { error, data, status } = await supabase
        .from("shopping_cart")
        .delete()
        .eq("id", cardInfo.id);
      setLoading((prev) => ({ ...prev, del: false }));
    } catch (error) {
      toast({
        title: "خطا",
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

  const handleAddItem = async () => {
    const supabase = await createClient();
    try {
      setLoading((prev) => ({ ...prev, inc: true }));
      //Get the authenticated user
      // const { data: authData, error: authError } =
      //   await supabase.auth.getUser();
      // if (authError || !authData?.user) {
      //   console.error("Error fetching authenticated user:", authError?.message);
      //   return;
      // }

      // const authId = authData.user.id;

      // // Step 2: Fetch user ID from the "users" table
      // const { data: userData, error: userError } = await supabase
      //   .from("users")
      //   .select("id")
      //   .eq("auth_id", authId)
      //   .limit(1) // Ensure no multi-row errors
      //   .single(); // Safe because we use limit(1)

      // if (userError || !userData) {
      //   console.error(
      //     "Error fetching user from users table:",
      //     userError?.message
      //   );
      //   return;
      // }

      // const userId = userData.id;
      const userId = await getUserId();

      // Step 3: Check if the user already has an item in the shopping cart
      const { data: cartItem, error: cartError } = await supabase
        .from("shopping_cart")
        .select("id, quantity")
        .eq("user_id", userId)
        .limit(1) // Ensure no multi-row errors
        .single(); // Safe because we use limit(1)

      if (cartError && cartError.details !== "No rows found") {
        console.error("Error checking shopping cart:", cartError?.message);
        return;
      }

      if (cartItem) {
        // Step 4: Increment quantity if item exists
        const { error: updateError } = await supabase
          .from("shopping_cart")
          .update({ quantity: cartItem.quantity + 1 }) // Increment by 1
          .eq("id", cartItem.id);
        setLoading((prev) => ({ ...prev, inc: false }));

        if (updateError) {
          console.error("Error updating quantity:", updateError.message);
          return;
        }

        console.log("Item quantity incremented successfully.");
      } else {
        // Step 5: Insert new item if not in the shopping cart
        const { error: insertError } = await supabase
          .from("shopping_cart")
          .insert([{ user_id: userId, quantity: 1 }]);

        if (insertError) {
          console.error("Error adding new item:", insertError.message);
          return;
        }
      }
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  const handleDecrement = async () => {
    const supabase = await createClient();
    try {
      const userId = await getUserId();
      setLoading((prev) => ({ ...prev, dec: true }));
      console.log(userId?.id);

      const { data: cartItem, error: cartError } = await supabase
        .from("shopping_cart")
        .select("id, quantity")
        .eq("user_id", userId?.id)
        .limit(1) // Ensure no multi-row errors
        .single(); // Safe because we use limit(1)

      if (cartError && cartError.details !== "No rows found") {
        console.error("Error checking shopping cart:", cartError?.message);
        return;
      }

      if (cartItem) {
        // Step 4: Decrement quantity if item exists . at least one item
        const { id, quantity } = cartItem;
        if (quantity > 1) {
          const { error: updateError } = await supabase
            .from("shopping_cart")
            .update({ quantity: quantity - 1 })
            .eq("id", id);
          setLoading((prev) => ({ ...prev, dec: false }));
        } else {
          const { error: deleteError } = await supabase
            .from("shopping_cart")
            .delete()
            .eq("id", id);
          setLoading((prev) => ({ ...prev, dec: false }));

          if (deleteError) {
            console.error("Error deleting item:", deleteError);
            setLoading((prev) => ({ ...prev, dec: false }));
          }
        }
      }
    } catch (error) {
      console.error("Unexpected error:", error);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      await getProductImage();
    };

    fetchData();
  }, []);

  return (
    <div className="flex flex-col items-center border gap-2 rounded-lg p-1 justify-center box-border">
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
            <Button
              variant={"ghost"}
              className="border text-black rounded-md"
              onClick={handleAddItem}
            >
              {inc ? <Loader /> : <Icon name="plus" />}
            </Button>
            <p>مقدار</p>
            <p>{cardInfo.quantity}</p>
            <Button
              variant={"ghost"}
              className="border text-black rounded-md"
              onClick={handleDecrement}
            >
              <Icon name="minus" />
            </Button>
          </div>
          <div>
            <Button
              variant={"danger"}
              onClick={handleDeleteItem}
              className="border  rounded-md"
            >
              {del ? <Loader /> : <Icon name="trash" strokeWidth={1.5} />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardItem;
