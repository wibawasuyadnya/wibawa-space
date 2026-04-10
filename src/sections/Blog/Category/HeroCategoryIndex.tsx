import React from "react";
import { categoryhero } from "@/data/data";

const HeroCategory = () => {
  return (
    <div className="site-container pt-8 pb-6 border-b border-gray-100">
      <h1 className="text-[20px] font-bold text-gray-900 mb-2">{categoryhero.title}</h1>
      <p className="text-base text-gray-600 leading-relaxed">{categoryhero.description}</p>
    </div>
  );
};

export default HeroCategory;
