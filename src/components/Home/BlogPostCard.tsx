import React from "react";
import Link from "next/link";
import { SanityPost } from "@/types";

interface BlogListCardProps {
  view_type?: string;
  data_posts?: SanityPost[];
  targetClass?: string;
}

const BlogListCard = ({ data_posts }: BlogListCardProps) => {
  if (!data_posts || data_posts.length === 0) return null;

  return (
    <ul className="divide-y divide-gray-100">
      {data_posts.map((post, index) => {
        const createdAt = new Date(Date.parse(post._createdAt)).toLocaleDateString(undefined, {
          month: "long",
          year: "numeric",
        });

        return (
          <li key={post._id || index} className="py-4">
            <Link
              href={`/blog/${post.slug.current}`}
              className="text-base font-semibold text-gray-900 underline decoration-gray-400 hover:decoration-gray-700 transition-all"
            >
              {post.title}
            </Link>
            <p className="text-sm text-gray-500 mt-1">
              {createdAt}
              {post.author?.name && (
                <> &middot; <Link href={`/blog/author/${post.author.slug.current}`} className="hover:underline">{post.author.name}</Link></>
              )}
            </p>
          </li>
        );
      })}
    </ul>
  );
};

export default BlogListCard;
