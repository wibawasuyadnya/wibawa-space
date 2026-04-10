import React from "react";
import Link from "next/link";
import { CategoryWithPosts } from "@/types";

interface CategoryBoxCardProps {
  data_post: CategoryWithPosts;
}

const CategoryBoxCard = ({ data_post }: CategoryBoxCardProps) => {
  return (
    <li className="py-5 border-b border-gray-100 last:border-0">
      <Link
        href={`/blog/category/${data_post.slug.current}`}
        className="text-base font-semibold text-gray-900 underline decoration-gray-400 hover:decoration-gray-700 transition-all"
      >
        {data_post.title}
      </Link>
      {data_post.description && (
        <p className="text-sm text-gray-600 mt-1 leading-relaxed">{data_post.description}</p>
      )}
      {data_post.posts && data_post.posts.length > 0 && (
        <p className="text-xs text-gray-400 mt-1">
          {data_post.posts.length} post{data_post.posts.length !== 1 ? "s" : ""}
        </p>
      )}
    </li>
  );
};

export default CategoryBoxCard;
