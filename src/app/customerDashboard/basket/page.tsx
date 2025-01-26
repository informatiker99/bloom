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
import BasicTable from "@/components/ui/table";

const Basket = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [userOrderData, setUserOrderData] = useState([]);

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
      const userOrders = await fetchUserOrders(supabase, userId.id);
      console.log(userOrders);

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

  useEffect(() => {
    const fetchUserOder = async () => {
      const supabase = await createClient();
      const userId = await getUserId();

      const userOrders = await fetchUserOrders(supabase, userId.id);
      setUserOrderData(userOrders);

      console.log(userOrders);
      // userOrders.reduce((prev, next) => {

      //   console.log(prev.products.price + next.products.price);
      //   return prev.products.price + next.products.price;
      // });
      const totalPrice = userOrders.reduce((total, order) => {
        return total + order.products.price * order.quantity;
      }, 0);

      console.log(`Total Price: ${totalPrice}`);

      // const totalPrice = userOrderData.reduce((sum, item) => {
      //   console.log(sum, item);

      //   // return sum + item.quantity * item.products.price;
      // });
    };

    fetchUserOder();
  }, []);
  const tableHeader = [
    { key: "created_at", label: "تاریخ ثبت سفارش", id: 1 },
    { key: "products.name", label: "نام محصول", id: 2 },
    { key: "product_id", label: "شناسه محصول", id: 3 },
    { key: "products.price", label: " قیمت", id: 4 },
    { key: "quantity", label: " تعداد", id: 5 },
    { key: "status", label: " وضعیت سفارش", id: 6 },
    // { key: "total_price", label: "جمع قیمت", id: 7 },
  ];

  return (
    <div className="flex flex-col w-full gap-1">
      {/* {error && <div className="text-red-500">{error}</div>} */}
      <div className="grid grid-cols-2 md:grid-cols-3 w-full p-5 justify-center gap-3">
        <div className="w-full col-span-full md:col-span-2 scroll">
          <BasicTable
            tableHeader={tableHeader}
            data={userOrderData}
          ></BasicTable>
        </div>
        <div className="w-full flex flex-col items-center p-5 col-span-full md:col-span-1 border border-bl-card-heading">
          <div>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad
            cupiditate commodi dolorem odio accusamus distinctio unde, molestiae
            asperiores soluta consequatur nisi dignissimos aperiam, tempore
            voluptatem dolores voluptates quisquam nostrum? Corporis.
          </div>
          <div className="flex w-full flex-col md:flex-row gap-4">
            <Button
              onClick={handleCheckout}
              disabled={loading}
              className="w-full"
            >
              {loading ? "در حال پردازش" : "تایید و پرداخت"}
            </Button>
            <Button className="w-ful" variant="warning">
              بازگشت به صفحه اصلی
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Basket;
Basket.displayName = "Basket";
