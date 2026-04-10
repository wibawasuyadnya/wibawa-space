import React from "react";
import Link from "next/link";
import { AllCategoryResponse } from "@/types";

interface ListCategoryIndexProps {
  data_category: AllCategoryResponse;
}

function ListCategoryIndex({ data_category }: ListCategoryIndexProps) {
  const { categories } = data_category;

  return (
    <div className="site-container py-6">
      <ul className="divide-y divide-gray-100">
        {categories && categories.map((cat, index) => (
          <li key={index} className="py-5">
            <Link
              href={`/blog/category/${cat.slug.current}`}
              className="text-base font-semibold text-gray-900 underline decoration-gray-400 hover:decoration-gray-700 transition-all"
            >
              {cat.title}
            </Link>
            {cat.description && (
              <p className="text-sm text-gray-600 mt-1 leading-relaxed">{cat.description}</p>
            )}
            {cat.posts && cat.posts.length > 0 && (
              <p className="text-xs text-gray-400 mt-1">{cat.posts.length} post{cat.posts.length !== 1 ? "s" : ""}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListCategoryIndex;
