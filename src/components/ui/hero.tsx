"use client";
import { createClient } from "@/utils/supabase/client";
import React, { useEffect, useState } from "react";
import * as motion from "framer-motion";
import hero from "../../../public/HP_pack.webp";
// import heroVideo from "../../../public/";

import Image from "next/image";
const Hero = () => {
  return (
    <div className="relative aspect-video  w-full h-full md:h-2/3  overflow-hidden">
      {/* <Image src={hero} alt="hero" width={1000} height={500}></Image> */}
      {/* <video
        src="background-video.mp4"
        className="absolute top-0 left-0 right-0 h-full object-cover  filter  brightness-75"
        autoPlay
        loop
        muted
        playsInline
      ></video> */}
      This is hero section
      
    </div>
  );
};

export default Hero;
