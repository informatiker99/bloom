"use client";
import { createClient } from "@/utils/supabase/client";
import React, { useEffect, useState } from "react";
import * as motion from "framer-motion";
import hero from "../../../public/HP_pack.webp";
// import heroVideo from "../../../public/";

import Image from "next/image";
const Hero = ({ imgSrc }: any) => {
  return (
    <div className="relative aspect-video  w-full h-full md:h-2/3  overflow-hidden">
      <Image src={imgSrc} alt="hero" fill className=""></Image>
      {/* <video
        src="background-video.mp4"
        className="absolute top-0 left-0 right-0 h-full object-cover  filter  brightness-75"
        autoPlay
        loop
        muted
        playsInline
      ></video> */}
    </div>
  );
};

export default Hero;
