"use client";
import React, { useState } from "react";
import Select from "../ui/select";
import { Slider } from "../ui/slider";
import { Button } from "../ui/button";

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
    type: "",
    arabica: "",
    robusta: "",
    roastLevel: "",
    origin: "",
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
    setCustomBlend((prev) => ({ ...prev, type: value }));
  };
  const handleRoastLevel = (value) => {
    console.log(value);
    setCustomBlend((prev) => ({ ...prev, roastLevel: value }));
  };

  const handleOrigin = (value) => {
    setCustomBlend((prev) => ({ ...prev, origin: value }));
  };

  return (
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

      <Button onClick={() => console.log(customBlend)}> بررسی و پرداخت</Button>
    </div>
  );
};

export default CoffeeCraft;
