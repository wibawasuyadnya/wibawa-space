import React from "react";
import { SanityCategory } from "@/types";

interface HeroCategorySlugProps {
  viewType: string;
  setViewType: (viewType: string) => void;
  categoryData: SanityCategory;
}

export default function HeroCategorySlug({ categoryData }: HeroCategorySlugProps) {
  return (
    <div className="site-container pt-8 pb-6 border-b border-gray-100">
      <p className="text-xs uppercase tracking-widest text-gray-400 mb-2">Category</p>
      <h1 className="text-[20px] font-bold text-gray-900 mb-2 capitalize">{categoryData.title}</h1>
      {categoryData.description && (
        <p className="text-base text-gray-600 leading-relaxed">{categoryData.description}</p>
      )}
    </div>
  );
}
