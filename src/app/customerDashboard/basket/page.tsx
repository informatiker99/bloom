"use client";
import { Button } from "@/components/ui/button";
import {
  decrementItem,
  fetchUserOrders,
  getUserId,
  incrementItem,
} from "@/lib/utils";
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
import Icon from "@/components/ui/icon";
import OrderStatus from "@/components/ui/orderStatusChecker";

const Basket = () => {
  // const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  // const [userOrderData, setUserOrderData] = useState([]);
  // const [totalPrice, setTotalPrice] = useState<number>(0);

  const initialState = {
    orderItems: [],
    loading: false,
    totalPrice: 0 as number,
  };

  const [state, setState] = useState(initialState);
  const { orderItems, loading, totalPrice } = state;

  const handleCheckout = async () => {
    setState((prev) => ({ ...prev, loading: true }));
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
      // const userOrders = await fetchUserOrders(supabase, userId.id);
      // console.log(userOrders);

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
      setState((prev) => ({ ...prev, loading: false }));
    }
  };

  useEffect(() => {
    const fetchUserOder = async () => {
      const supabase = await createClient();
      const userId = await getUserId();

      const userOrders = await fetchUserOrders(supabase, userId.id);
      // setUserOrderData(userOrders);
      setState((prev) => ({ ...prev, orderItems: userOrders }));

      const totalPrice = userOrders.reduce((total, order) => {
        return total + order.products.price * order.quantity;
      }, 0);
      setState((prev) => ({ ...prev, totalPrice: totalPrice }));
    };

    fetchUserOder();
  }, []);

  const handleIncrement = async (row) => {
    const supabase = await createClient();
    const userId = await getUserId();
    await incrementItem(supabase, row.product_id, userId.id);
    const updatedCart = await fetchUserOrders(supabase, userId.id);
    setState((prev) => ({ ...prev, orderItems: updatedCart }));
  };
  const handleDecrement = async (row) => {
    const supabase = await createClient();
    const userId = await getUserId();
    await decrementItem(supabase, row.product_id, userId.id);
    const updatedCart = await fetchUserOrders(supabase, userId.id);
    setState((prev) => ({ ...prev, orderItems: updatedCart }));
  };

  useEffect(() => {
    const calculateTotalPrice = () => {
      const total = orderItems.reduce((total, order) => {
        return total + (order.products?.price || 0) * order.quantity;
      }, 0);
      setState((prev) => ({ ...prev, totalPrice: total }));
    };

    calculateTotalPrice();
  }, [orderItems]);

  const tableColumns = [
    {
      key: "created_at",
      label: "تاریخ ثبت سفارش",
      id: 1,
      render: (row) => {
        const date = new Date(row.created_at);
        return <span>{date.toLocaleDateString("fa-IR")}</span>;
      },
    },
    { key: "products.name", label: "نام محصول", id: 2 },
    { key: "product_id", label: "شناسه محصول", id: 3 },
    { key: "products.price", label: " قیمت", id: 4 },
    // { key: "quantity", label: " تعداد", id: 5 },
    {
      key: "status",
      label: " وضعیت سفارش",
      id: 6,
      render: (row) => {
        return <OrderStatus status={row.status} />;
      },
    },
    {
      key: "quantity",
      label: " تعداد",
      id: 7,
      render: (row) => {
        return (
          <div className="flex gap-1 items-center">
            <Button
              onClick={() => handleIncrement(row)}
              variant="ghost"
              size="sm"
              className="rounded-lg border  hover:bg-blue-50"
            >
              <Icon name="plus"></Icon>
            </Button>
            <span>{row.quantity}</span>
            <Button
              onClick={() => handleDecrement(row)}
              variant="ghost"
              size="sm"
              className="rounded-lg border  hover:bg-blue-50"
            >
              <Icon name="minus"></Icon>
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div className="flex flex-col w-full gap-1">
      {/* {error && <div className="text-red-500">{error}</div>} */}
      <div className="grid grid-cols-2 md:grid-cols-3 w-full p-5 justify-center gap-3">
        <div className="w-full col-span-full md:col-span-2 scroll">
          <BasicTable tableHeader={tableColumns} data={orderItems}></BasicTable>
        </div>
        <div className="w-full flex flex-col items-center p-5 col-span-full md:col-span-1 border border-bl-card-heading gap-4">
          <div className="w-full flex flex-col items-center">
            <div className="flex items-center">
              <p>قیمت کل :</p>
              <p>{totalPrice}</p>
              <p>ریال</p>
            </div>
            <div>
              <p>ارسال به:</p>
              <p>آدرس شما</p>
            </div>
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
              بازگشت
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Basket;
Basket.displayName = "Basket";
