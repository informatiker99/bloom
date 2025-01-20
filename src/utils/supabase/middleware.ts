// import { createServerClient } from "@supabase/ssr";
// import { type NextRequest, NextResponse } from "next/server";

// export const updateSession = async (request: NextRequest) => {
//   try {
//     let response = NextResponse.next({
//       request: {
//         headers: request.headers,
//       },
//     });

//     const supabase = createServerClient(
//       process.env.NEXT_PUBLIC_SUPABASE_URL!,
//       process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
//       {
//         cookies: {
//           getAll() {
//             return request.cookies.getAll();
//           },
//           setAll(cookiesToSet) {
//             cookiesToSet.forEach(({ name, value }) =>
//               request.cookies.set(name, value)
//             );
//             response = NextResponse.next({
//               request,
//             });
//             cookiesToSet.forEach(({ name, value, options }) =>
//               response.cookies.set(name, value, options)
//             );
//           },
//         },
//       }
//     );

//     // دریافت اطلاعات کاربر
//     const user = await supabase.auth.getUser();

//     // مسیرهای محافظت‌شده (مثلاً داشبورد)
//     if (request.nextUrl.pathname.startsWith("/dashboard") && user.error) {
//       return NextResponse.redirect(new URL("/sign-in", request.url));
//     }

//     // جلوگیری از دسترسی کاربران واردشده به صفحه ورود
//     if (request.nextUrl.pathname === "/sign-in" && !user.error) {
//       return NextResponse.redirect(new URL("/dashboard", request.url));
//     }

//     // if(request.nextUrl.pathname==='forget-password' ) {
//     // }

//     return response;
//   } catch (e) {
//     return NextResponse.next({
//       request: {
//         headers: request.headers,
//       },
//     });
//   }
// };

import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";

export const updateSession = async (request: NextRequest) => {
  // This `try/catch` block is only here for the interactive tutorial.
  // Feel free to remove once you have Supabase connected.
  try {
    // Create an unmodified response
    let response = NextResponse.next({
      request: {
        headers: request.headers,
      },
    });

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll();
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) =>
              request.cookies.set(name, value)
            );
            response = NextResponse.next({
              request,
            });
            cookiesToSet.forEach(({ name, value, options }) =>
              response.cookies.set(name, value, options)
            );
          },
        },
      }
    );

    // This will refresh session if expired - required for Server Components
    // https://supabase.com/docs/guides/auth/server-side/nextjs

    // retrieve the usr session
    const user = await supabase.auth.getUser();
    if (user.error) {
      if (
        request.nextUrl.pathname.startsWith("/adminDashboard") ||
        request.nextUrl.pathname.startsWith("/customerDashboard")
      ) {
        return NextResponse.redirect(new URL("/login", request.url));
      }
      return response;
    }
    // fetch user role from database
    const { data, error: roleError } = await supabase
      .from("users")
      .select("role")
      .eq("auth_id", user.data.user?.id)
      .single();

    const role = data?.role;
    const pathname = request.nextUrl.pathname;

    // If role retrieval fails, redirect to login
    if (!data?.role || roleError) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    // protected routes

    if (pathname.startsWith("/adminDashboard")) {
      if (role !== "admin") {
        // Redirect non-admin users away from admin routes
        return NextResponse.redirect(new URL("/login", request.url));
      }
    } else if (pathname.startsWith("/customerDashboard")) {
      if (role !== "customer") {
        // Redirect non-customer users away from customer routes
        return NextResponse.redirect(new URL("/login", request.url));
      }
    }

    if (pathname === "/") {
      if (role === "admin") {
        // return NextResponse.redirect(new URL("/adminDashboard", request.url));
        return NextResponse.next();
      } else if (role === "customer") {
        // return NextResponse.redirect(new URL("/customerDashboard", request.url));
        return NextResponse.next();
      }
    }

    // /////////////////////// the code bellow works but the abow code is better !!

    // if (
    //   request.nextUrl.pathname.startsWith("/adminDashboard") &&
    //   request.nextUrl.pathname.startsWith("/customerDashboard") &&
    //   user.error
    // ) {
    //   return NextResponse.redirect(new URL("/login", request.url));
    // }
    // if (
    //   request.nextUrl.pathname.startsWith("/customerDashboard") &&
    //   user.error
    // ) {
    //   return NextResponse.redirect(new URL("/login", request.url));
    // }
    // // protect admin routes from users
    // if (
    //   request.nextUrl.pathname.startsWith("/adminDashboard") &&
    //   data?.role === "customer"
    // ) {
    //   return NextResponse.redirect(new URL("/login", request.url));
    // }
    // // redirect the admin to admin dashboard
    // if (
    //   request.nextUrl.pathname.startsWith("/adminDashboard") &&
    //   data?.role === "admin"
    // ) {
    //   return NextResponse.redirect(new URL("adminDashboard", request.url));
    // }
    // if (request.nextUrl.pathname === "/" && !user.error) {
    //   // return NextResponse.redirect(new URL("/protected", request.url));
    //   return NextResponse.next();
    // }

    return response;
  } catch (e) {
    // If you are here, a Supabase client could not be created!
    // This is likely because you have not set up environment variables.
    // Check out http://localhost:3000 for Next Steps.
    return NextResponse.next({
      request: {
        headers: request.headers,
      },
    });
  }
};
