"use client";
import { Button } from "@/components/ui/button";
import { fetchUserOrders, getUserId } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";
import React, { useEffect, useState } from "react";
import {
  fetchShoppingCartItems,
  fetchProductStock,
  updateProductStock,
  updateCartStatus,
  createOrders,
} from "@/lib/utils";

const Basket = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  

  const handleCheckout = async () => {
    setLoading(true);
    setError("");
    try {
      const supabase = await createClient();
      const userId = await getUserId();

      if (!userId.id) {
        throw new Error("User not found");
      }

      // Fetch cart items
      const cartItems = await fetchShoppingCartItems(supabase, userId.id);

      // Check stock availability
      const productIds = cartItems.map((item) => item.product_id);
      const products = await fetchProductStock(supabase, productIds);
      // console.log(products);

      // Debug: Check the data being fetched
      // console.log("Cart Items:", cartItems);
      // console.log("Products from DB:", products);

      // Ensure each item has enough stock
      cartItems.forEach((item) => {
        const product = products.find((pr) => pr.id === item.product_id);
        if (!product) {
          throw new Error(
            `Product with id ${item.product_id} is not found in the products table`
          );
        }

        if (product.stock < item.quantity) {
          throw new Error(`Product ${item.product_id} is out of stock`);
        }
      });

      // fethc the users order to show in UI
      await fetchUserOrders(supabase, userId.id);
      // Update product stock
      await updateProductStock(supabase, products, cartItems);

      // Update cart status to completed
      await updateCartStatus(supabase, userId.id);

      // Create orders
      await createOrders(supabase, cartItems, userId.id);

      // Handle successful checkout (e.g., navigate to a success page)
      // router.push("/success"); // Uncomment and use router for redirection
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
    
  // const fetchUserOder  =async ()=>{

  // }
    
  // }, [])
  

  return (
    <div className="flex flex-col">
      {error && <div className="text-red-500">{error}</div>}
      <Button onClick={handleCheckout} disabled={loading}>
        {loading ? "Processing..." : "Checkout"}
      </Button>
    </div>
  );
};

export default Basket;
Basket.displayName = "Basket";
