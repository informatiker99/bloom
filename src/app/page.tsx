import React from "react";

const page = () => {
  return (
    <div>
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover filter brightness-50 "
      >
        <source src="/background-vid-2.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default page;
