import localFont from "next/font/local";
import Icon from "../ui/icon";
import { cn } from "@/utils/cn";
import Link from "next/link";
// import {}from "../../../public/fonts"
const ahang = localFont({ src: "../../../public/fonts/Ahang-Regular.ttf" });

const Footer = () => {
  return (
    <footer
      className={cn(
        "bg-gray-900 text-gray-100 py-8 md:h-[400px]",
        ahang.className
      )}
    >
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Section */}
        <div className="flex flex-col">
          <h2 className="text-2xl font-bold text-white">قهوه بلوم</h2>
          <p className="text-sm pt-4 text-gray-400">
            فروشگاه آنلاین شما برای خرید دانه‌های قهوه ممتاز، تجهیزات دم‌آوری و
            تمام چیزهایی که طرفداران قهوه به آن نیاز دارند.
          </p>
          <div className="pt-6 flex gap-4">
            <Link href="#" className="text-gray-400 hover:text-white">
              {/* <Icon name="facebook" size="lg" /> */}
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white">
              <Icon name="twitter" size="lg" />
            </Link>
            <Link href="#" className="text-gray-400 hover:text-white">
              <Icon name="instagram" size="lg" />
            </Link>
          </div>
        </div>

        {/* Navigation Section */}
        <div>
          <h3 className="font-semibold text-white text-sm md:text-lg">
            لینک‌های سریع
          </h3>
          <ul className="pt-4 space-y-2">
            <li>
              <Link href={"/store"} className="text-gray-400 hover:text-white">
                خرید قهوه
              </Link>
            </li>
            <li>
              <Link href={"aboutus"} className="text-gray-400 hover:text-white">
                درباره ما
              </Link>
            </li>
            <li>
              <Link
                href={"/contact"}
                className="text-gray-400 hover:text-white"
              >
                تماس با ما
              </Link>
            </li>
            <li>
              <Link href={"/blogs"} className="text-gray-400 hover:text-white">
                بلاگ قهوه
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support Section */}
        <div>
          <h3 className="text-sm md:text-lg font-semibold text-white ">
            پشتیبانی مشتریان
          </h3>
          <ul className="pt-4 space-y-2">
            <li>
              <Link href="/faq" className="text-gray-400 hover:text-white">
                سوالات متداول
              </Link>
            </li>
            <li>
              <Link href="/shipping" className="text-gray-400 hover:text-white">
                ارسال و بازگشت کالا
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="text-gray-400 hover:text-white">
                سیاست حفظ حریم خصوصی
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-gray-400 hover:text-white">
                شرایط و ضوابط
              </Link>
            </li>
          </ul>
        </div>
        {/* Contact Section */}

        <div>
          <h3 className="text-sm md:text-lg font-semibold text-white">
            تماس با ما
          </h3>
          <div className="pt-4 text-gray-400 flex">
            <Icon name="map-pinned" className="mr-2" />
            <p>خیابان قهوه، تهران، ایران</p>
          </div>
          <div className="pt-4 text-gray-400 flex">
            <Icon name="phone" className="mr-2" />
            <p>+98 9384935387</p>
          </div>

          <div className="flex pt-2 text-gray-400">
            <Icon name="mail" className="mr-2" />
            <p>support@coffeebloom.com</p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-12 text-center text-sm text-gray-400">
        <p>
          &copy; {new Date().getFullYear()} Bloom Coffee. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
