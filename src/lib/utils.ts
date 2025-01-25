import { createClient } from "@/utils/supabase/client";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const getUserId = async () => {
  const supabase = await createClient();
  try {
    //Get the authenticated user
    const { data: authData, error: authError } = await supabase.auth.getUser();
    if (authError || !authData?.user) {
      console.error("Error fetching authenticated user:", authError?.message);
      return;
    }

    const authId = authData.user.id;

    // Step 2: Fetch user ID from the "users" table
    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("id")
      .eq("auth_id", authId)
      .limit(1) // Ensure no multi-row errors
      .single(); // Safe because we use limit(1)

    if (userError || !userData) {
      console.error(
        "Error fetching user from users table:",
        userError?.message
      );
      return;
    }
    return userData;
  } catch (err) {
    console.error(err);
  }
};

//////////////

// Helper function to fetch shopping cart items
const fetchShoppingCartItems = async (supabase, userId) => {
  const { data, error } = await supabase
    .from("shopping_cart")
    .select("*,products(price)")
    .eq("user_id", userId)
    .eq("status", "pending");
  if (error) throw new Error("Failed to fetch shopping cart items");
  return data;
};

// Helper function to fetch product stock information
const fetchProductStock = async (supabase, productIds) => {
  const { data, error } = await supabase
    .from("products")
    .select("id, stock")
    .in("id", productIds);

  if (error) throw new Error("Failed to fetch product stock");
  return data;
};

// Helper function to update product stock
const updateProductStock = async (supabase, products, cartItems) => {
  const stockUpdates = cartItems.map((item) => {
    const product = products.find((pr) => pr.id === item.product_id);
    if (product) {
      return supabase
        .from("products")
        .update({
          stock: product.stock - item.quantity,
        })
        .eq("id", item.product_id);
    } else {
      throw new Error(
        `Product with id ${item.product_id} not found in products table`
      );
    }
  });
  await Promise.all(stockUpdates);
};

// Helper function to update shopping cart status
const updateCartStatus = async (supabase, userId) => {
  const { error } = await supabase
    .from("shopping_cart")
    .update({ status: "completed" })
    .eq("user_id", userId)
    .eq("status", "pending");
  if (error) throw new Error("Failed to update shopping cart status");
};

// Helper function to create orders
const createOrders = async (supabase, cartItems, userId) => {
  const { error } = await supabase.from("orders").insert(
    cartItems.map((item) => ({
      user_id: userId,
      product_id: item.product_id,
      quantity: item.quantity,
      total_price: item.quantity * item.products.price,
    }))
  );
  if (error) throw new Error("Failed to create orders");
};

// Helper function to fetch the user orders for showing in UI

const fetchUserOrders = async (supabase, userId) => {
  const { data, error } = await supabase
    .from("orders")
    .select(
      `
        id, 
        product_id, 
        quantity, 
        total_price, 
        status, 
        created_at,
        products (
          name, 
          price, 
          image_url
        )
      `
    )
    .eq("user_id", userId);
  console.log(data[0]);

  if (error) throw new Error("Failed to fetch orders");
  return data;
};

export {
  fetchShoppingCartItems,
  fetchProductStock,
  updateProductStock,
  updateCartStatus,
  createOrders,
  fetchUserOrders,
};
