import Image from "next/image";
import React from "react";
import headImage from "../../../../public/pexels-fakhribagirov-18434692.jpg";
const Brand = () => {
  return (
    <div className="w-full flex flex-col items-center filter  brightness-75">
      <div className="h-[30vh] w-full">
        <Image
          src={headImage}
          alt="coffee-img"
          style={{
            height: "30vh",
            objectFit: "cover",
            backgroundPosition: "center",
          }}
        ></Image>
      </div>

      
    </div>
  );
};

export default Brand;
