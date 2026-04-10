import React from "react";

interface BlogHeroProps {
  viewType: string;
  setViewType: (viewType: string) => void;
}

export default function BlogHero({ }: BlogHeroProps) {
  return (
    <div className="site-container pt-8 pb-4 border-b border-gray-100">
      <h1 className="text-[20px] font-bold text-gray-900 mb-2">Blog</h1>
      <p className="text-base text-gray-600 leading-relaxed">
        Writing about software, design, and whatever else I&apos;m thinking about.
      </p>
    </div>
  );
}
