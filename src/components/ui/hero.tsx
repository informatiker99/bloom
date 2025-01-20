"use client";
import { createClient } from "@/utils/supabase/client";
import React, { useEffect, useState } from "react";
import * as motion from "framer-motion";

const Hero = () => {
  const getImageList = async () => {
    try {
      const supabase = createClient();
      const { data, error } = await supabase.storage
        .from("procuts_images").list()
        
      console.log(data);

      if (error) {
        throw new Error(error.message);
      }
    } catch (err) {
      console.error("Error fetching images:", err);
    }
  };

  const [image, setImage] = useState([]);

  useEffect(() => {
    getImageList();
  }, []);
  return <div></div>;
};

export default Hero;
