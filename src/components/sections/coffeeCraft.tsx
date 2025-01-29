"use client";
import React, { useState } from "react";
import Select from "../ui/select";
import { Slider } from "../ui/slider";

const CoffeeCraft = () => {
  const coffeeBeanTypes = [
    {
      label: "عربیکا",
      value: "1",
    },
    {
      label: "ربوستا",
      value: "2",
    },
    {
      label: "مخلوط های ویژه",
      value: "3",
    },
  ];

  const roastLevel = [
    { label: "تیره ", value: "dark" },
    { label: "میانه", value: "medium" },
    { label: "روشن", value: "light" },
  ];

  const origin = [
    { label: "تک خاستگاه", value: "singleOrigin" },
    { label: "برزیل", value: "brazile" },
    { label: "آفریقا", value: "africa" },
  ];

  const hanldeSelect = (value) => {
    console.log(value);
  };
  const [sliderValue, setSliderValue] = useState<number[]>([50]);
  const handleValueChange = (value: number[]) => {
    setSliderValue(value);
    console.log("Selected Value:", value[0]); // Access the dragged value
  };

  const handleSlide = (e) => {
    console.log(e.target.value);
  };
  return (
    <div className="flex flex-col gap-3">
      <Select
        options={coffeeBeanTypes}
        onSelect={hanldeSelect}
        caption={"نوع دانه"}
      ></Select>
      <div>
        <label htmlFor="">درصد عربیکا</label>
        <p>{sliderValue} %</p>
        <Slider
          defaultValue={[33]}
          max={100}
          step={1}
          value={sliderValue}
          onValueChange={handleValueChange}
        />
      </div>
      <div>
        <label htmlFor="">درصد روبوستا</label>
        <Slider defaultValue={[33]} max={100} step={5} />
      </div>

      <Select
        options={roastLevel}
        onSelect={hanldeSelect}
        caption={"درجه برشته کاری"}
      ></Select>
      <Select
        options={origin}
        onSelect={hanldeSelect}
        caption={"خاستگاه"}
      ></Select>
    </div>
  );
};

export default CoffeeCraft;
