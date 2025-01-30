"use client";
import React, { useState } from "react";
import Select from "../ui/select";
import { Slider } from "../ui/slider";
import { Button } from "../ui/button";
import { addCustomBlend, cn, getUserId } from "@/lib/utils";
import { createClient } from "@/utils/supabase/client";

const CoffeeCraft = () => {
  const coffeeBeanTypes = [
    { label: "عربیکا", value: "عربیکا" },
    { label: "ربوستا", value: "ربوستا" },
    { label: "مخلوط های ویژه", value: "مخلوط های ویژه" },
  ];

  const roastLevel = [
    { label: "تیره ", value: "dark" },
    { label: "میانه", value: "medium" },
    { label: "روشن", value: "light" },
  ];

  const origin = [
    { label: "تک خاستگاه", value: "تک خاستگاه" },
    { label: "برزیل", value: "برزیل" },
    { label: "آفریقا", value: "آفریقا" },
  ];

  const [arabicaValue, setArabicaValue] = useState<number>(50);
  const [robustaValue, setRobustaValue] = useState<number>(50);

  const [customBlend, setCustomBlend] = useState({
    granulationType: "",
    arabica: "",
    robusta: "",
    roastLevel: "",
    origin: "",
    weight: 0,
  });

  const handleArabicaChange = (value: number[]) => {
    const newArabicaValue = value[0];
    setArabicaValue(newArabicaValue);
    setRobustaValue(100 - newArabicaValue);
    setCustomBlend((prev) => ({ ...prev, arabica: value.toString() }));
  };

  const handleRobustaChange = (value: number[]) => {
    const newRobustaValue = value[0];
    setRobustaValue(newRobustaValue);
    setArabicaValue(100 - newRobustaValue);
    setCustomBlend((prev) => ({ ...prev, robusta: value.toString() }));
  };

  const handleSetType = (value) => {
    console.log(value);
    setCustomBlend((prev) => ({ ...prev, granulationType: value }));
  };
  const handleRoastLevel = (value) => {
    console.log(value);
    setCustomBlend((prev) => ({ ...prev, roastLevel: value }));
  };

  const handleOrigin = (value) => {
    setCustomBlend((prev) => ({ ...prev, origin: value }));
  };

  const videos = [
    "video/harvest1.mp4",
    "video/harvest2.mp4",
    "video/roast1.mp4",
  ];
  const [activeIndex, setActiveIndex] = useState(null);

  const handleSize = (index) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  const handleWeightChange = (value) => {
    console.log(value[0]);

    setCustomBlend((prev) => ({ ...prev, weight: value[0] }));
  };

  const handleAddtoBasket = async () => {
    const supabase = await createClient();
    const userId = await getUserId();
    await addCustomBlend(
      supabase,
      userId.id,
      customBlend.granulationType,
      customBlend.arabica,
      customBlend.robusta,
      customBlend.origin,
      customBlend.roastLevel,
      customBlend.weight
    );
  };

  return (
    <div className="flex flex-col  md:flex-row w-full justify-center ">
      <div className="flex flex-col gap-3">
        <Select
          options={coffeeBeanTypes}
          onSelect={(value) => handleSetType(value)}
          caption={"نوع دانه"}
        />
        {
          <>
            <div>
              <label>درصد عربیکا</label>
              <p>{arabicaValue}%</p>
              <Slider
                value={[arabicaValue]}
                max={100}
                step={5}
                onValueChange={handleArabicaChange}
              />
            </div>
            <div>
              <label>درصد روبوستا</label>
              <p>{robustaValue}%</p>
              <Slider
                value={[robustaValue]}
                max={100}
                step={5}
                onValueChange={handleRobustaChange}
              />
            </div>
          </>
        }

        <Select
          options={roastLevel}
          onSelect={(value) => handleRoastLevel(value)}
          caption={"درجه برشته کاری"}
        />
        <Select
          options={origin}
          onSelect={(value) => handleOrigin(value)}
          caption={"خاستگاه"}
        />
        <p>{customBlend.weight}گرم</p>
        <Slider
          value={[customBlend.weight]}
          max={5000}
          step={10}
          onValueChange={(value) => handleWeightChange(value)}
        />

        <Button onClick={() => handleAddtoBasket()}>
          {" "}
          بررسی و افزودن به سبد
        </Button>
      </div>

      <div className="flex flex-col md:flex-row gap-2 p-4 w-full mx-auto ">
        {videos.map((item, index) => (
          <div
            key={index}
            className={cn(
              "transition-all duration-500 overflow-hidden rounded-sm cursor-pointer bg-gray-200",
              activeIndex === index
                ? "h-48 w-full md:h-full md:w-1/2"
                : "h-20 w-full md:h-full md:w-1/6"
            )}
            onClick={() => handleSize(index)}
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              src={item}
              className="object-cover w-full h-full brightness-75"
            ></video>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoffeeCraft;
