import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ClientSideToast from "@/hooks/clientSideToast";
import { signInAction } from "@/serverActions/actions";
import { createClient } from "@/utils/supabase/client";
import React from "react";

const page = async () => {
  const supabase = await createClient();
  const { data: session } = await supabase.auth.getSession();
  console.log(session,'****');

  return (
    <div className="flex w-full justify-center ">
      {session && session !== null && (
        <ClientSideToast
          title="خوش آمدید"
          description="باموفقیت وارد شدید"
          variant={"success"}
        />
      )}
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
      </form>
    </div>
  );
};

export default page;
