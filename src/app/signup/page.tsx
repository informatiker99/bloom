"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signUpAction } from "@/serverActions/actions";
import { Label } from "@radix-ui/react-label";
import React from "react";
import { useForm } from "react-hook-form";

 
const Signup = () => {
   
  return (
    <div className="flex w-full p-2 justify-center items-center">
      <form
        // onSubmit={handleSubmit(submitForm)}
        action={signUpAction}
        className="w-1/2 flex flex-col gap-3 "
      >
        <div>
          <label htmlFor="fullname">نام و نام خانوادگی</label>
          <Input
            //  {...register("fullname")}
            name="fullname"
          ></Input>
        </div>
        <div>
          <label htmlFor="fullname">ایمیل</label>
          <Input
            // {...register("email")}
            name="email"
          ></Input>
        </div>
        <div>
          <label htmlFor="fullname"> شماره همراه </label>
          <Input
            // {...register("phoneNumber")}
            name="phoneNumber"
          ></Input>
        </div>
        <div>
          <label htmlFor="fullname"> کلمه عبور </label>
          <Input
            // {...register("password")}
            name="password"
          ></Input>
        </div>
        <div>
          <label htmlFor="postalCode"> کد پستی</label>
          <Input
            // {...register("password")}
            name="postalCode"
          ></Input>
        </div>
        <div>
          <Label htmlFor="address" className="text-sm"> آدرس</Label>
          <Input
            // {...register("address")}
            name="address px-2"
          ></Input>
        </div>
        <div className="flex w-full justify-center p-3">
          <Button variant={"default"} type="submit">
            ثبت نام
          </Button>
        </div>
      </form>
    </div>
  );
};

export default Signup;
