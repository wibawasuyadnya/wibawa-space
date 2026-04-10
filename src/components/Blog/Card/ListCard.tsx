import React from "react";
import Link from "next/link";
import { SanityPost } from "@/types";

interface ListCardProps {
  data_post: SanityPost;
}

const ListCard = ({ data_post }: ListCardProps) => {
  const post = data_post;
  const createdAt = new Date(Date.parse(post._createdAt)).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const excerpt = post.body.reduce((acc: string, content) => {
    if (content._type === "block") {
      acc += (content.children?.[0]?.text ?? "") + " ";
    }
    return acc;
  }, "").trim().slice(0, 200);

  return (
    <li className="py-5 border-b border-gray-100 last:border-0">
      <Link
        href={`/blog/${post.slug.current}`}
        className="text-base font-semibold text-gray-900 underline decoration-gray-400 hover:decoration-gray-700 transition-all leading-snug"
      >
        {post.title}
      </Link>
      {excerpt && (
        <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">
          {excerpt}{excerpt.length === 200 ? "…" : ""}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2">
        <span className="text-xs text-gray-400">{createdAt}</span>
        {post.author?.name && (
          <>
            <span className="text-xs text-gray-300">&middot;</span>
            <Link href={`/blog/author/${post.author.slug.current}`} className="text-xs text-gray-500 hover:underline">
              {post.author.name}
            </Link>
          </>
        )}
        {post.categories?.map((cat, i) => (
          <Link key={i} href={`/blog/category/${cat.slug.current}`} className="text-xs text-gray-500 hover:underline">
            #{cat.title}
          </Link>
        ))}
      </div>
    </li>
  );
};

export default ListCard;
