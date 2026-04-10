import React from "react";

interface SkeletonListProps {
  number?: number;
}

const SkeletonList = ({ number = 5 }: SkeletonListProps) => {
  return (
    <div className="divide-y divide-gray-100">
      {Array.from({ length: number }).map((_, i) => (
        <div key={i} className="py-5 animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
          <div className="h-3 bg-gray-100 rounded w-full mb-1" />
          <div className="h-3 bg-gray-100 rounded w-2/3" />
          <div className="h-3 bg-gray-100 rounded w-24 mt-2" />
        </div>
      ))}
    </div>
  );
};

export default SkeletonList;
