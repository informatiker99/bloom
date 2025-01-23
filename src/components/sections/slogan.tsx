import Image, { ImageProps } from "next/image";
import React from "react";

const Slogan = ({ slogan, src }: { slogan: string; src: any }) => {
  const imageProps: ImageProps = {
    src,
    alt: "slogan",
    width: 100,
    height: 100,
  };
  return (
    <div className="w-full flex flex-col md:flex-row justify-center items-center ">
      <Image {...imageProps}></Image>
      <h3 className="text-sm md:text-base text-bl-slogan ">{slogan}</h3>
    </div>
  );
};

export default Slogan;
