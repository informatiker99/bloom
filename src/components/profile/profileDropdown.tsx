"use client";
import React, { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { signOutAction } from "@/serverActions/actions";
import Icon from "../ui/icon";
import { createClient } from "@/utils/supabase/client";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ProfileDropdown = () => {
  const router = useRouter();
  const [userState, setUserState] = useState<any>(null);
  const handleSignOut = async () => {
    await signOutAction();
  };

  const handleUserCheck = async () => {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();
    setUserState(user);
  };

  useEffect(() => {
    handleUserCheck();
  }, []);

  return (
    <div>
      <DropdownMenu dir="rtl">
        <DropdownMenuTrigger className="px-2">
          <Icon name="user" className="cursor-pointer" hover />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          {userState?.email ? (
            <>
              <DropdownMenuItem>
                <span
                  onClick={() => router.push(`/customerDashboard`)}
                  className="flex items-center justify-between w-full"
                >
                  داشبورد <Icon name="layout-dashboard"></Icon>
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="flex items-center justify-between w-full"
              >
                تنظیمات <Icon name="settings"></Icon>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={handleSignOut}
                className="flex items-center justify-between w-full"
              >
                خروج <Icon name="log-out"></Icon>
              </DropdownMenuItem>
            </>
          ) : (
            <>
              <DropdownMenuItem>
                <Link
                  href={"/login"}
                  className="flex items-center justify-between w-full"
                >
                  ورود <Icon name="log-in" />
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link
                  href={"/signup"}
                  className="flex items-center justify-between w-full"
                >
                  ثبت نام <Icon name="book-user"></Icon>
                </Link>
              </DropdownMenuItem>
            </>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default ProfileDropdown;
