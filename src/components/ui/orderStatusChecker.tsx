import { cn } from "@/lib/utils";
import { cva } from "class-variance-authority";
import React from "react";
type OrderStatus = {
  status: "pending" | "completed" | "cancelled";
};

const OrderStatus = ({ status }: OrderStatus) => {
  const toPersianStatus =
    status === "pending"
      ? "درحال پردازش"
      : status === "completed"
      ? "ارسال شده"
      : status === "cancelled"
      ? "لغوشده"
      : "";

  const Statusvariants = cva("border text-xs md:text-sm flex items-center justify-center rounded-sm py-1 px-1 ", {
    variants: {
      status: {
        pending:
          "text-bl-light-blue border-bl-light-blue hover:border-bl-light-blue-hover hover:text-bl-light-blue-hover",
        completed:
          "text-green-500 border-green-500 hover:border-green-600 hover:text-green-600",
        cancelled:
          "text-red-500 border-red-500 hover:border-red-600 hover:text-red-600",
      },
    },
  });
  return (
    <span className={cn(Statusvariants({ status }))}>{toPersianStatus}</span>
  );
};

export default OrderStatus;
