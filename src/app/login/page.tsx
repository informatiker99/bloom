import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signInAction } from "@/serverActions/actions";
import Link from "next/link";
import React from "react";

const page = async () => {
  return (
    <div className="flex w-full justify-center ">
      <form action={signInAction} className="flex flex-col items-center w-1/2">
        <div className="w-full">
          <Label>ایمیل </Label>
          <Input name="email"></Input>
        </div>
        <div className="w-full">
          <Label>کلمه عبور</Label>
          <Input name="password"></Input>
        </div>
        <div className="p-2 w-full flex justify-center">
          <Button type="submit">ورود</Button>
        </div>
        <Link href={"/signup"} className="text-sm hover:underline ">
          ایجاد حساب کاربری
        </Link>
      </form>
    </div>
  );
};

export default page;
