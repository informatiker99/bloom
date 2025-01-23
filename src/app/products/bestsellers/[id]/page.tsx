"use client";
import { useRouter, useSearchParams } from "next/navigation";
import React from "react";

const page = () => {
  const searchParams = useSearchParams();


  console.log(searchParams);

  return <div>page</div>;
};

export default page;
