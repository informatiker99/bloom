"use client";
import { useToast } from "@/hooks/use-toast";
import React, { useEffect } from "react";
type ToastProps = {
  title?: string;
  description?: string;
  variant?:
    | "default"
    | "destructive"
    | "success"
    | "error"
    | "warning"
    | "danger"
    | null;
};
const ClientSideToast = ({ title, description, variant }: ToastProps) => {
  const { toast } = useToast();

  useEffect(() => {
    toast({
      title,
      description,
      variant,
    });
  }, []);
  return null;
};

export default ClientSideToast;
