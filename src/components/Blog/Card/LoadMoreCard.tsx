import React, { useState } from "react";
import ListCard from "@/components/Blog/Card/ListCard";
import { SanityPost } from "@/types";

interface LoadMoreCardProps {
  data_view_type?: string;
  post_item?: SanityPost[];
}

function LoadMoreCard({ post_item }: LoadMoreCardProps) {
  const [showCount, setShowCount] = useState<number>(10);
  const posts = post_item;

  if (!posts || posts.length === 0) return null;

  const visible = posts.slice(0, showCount);

  return (
    <div>
      <ul>
        {visible.map((post, index) => (
          <ListCard key={post._id || index} data_post={post} />
        ))}
      </ul>
      {showCount < posts.length && (
        <button
          onClick={() => setShowCount((c) => c + 10)}
          className="mt-6 text-sm text-gray-500 underline decoration-gray-300 hover:decoration-gray-600 transition-all"
        >
          Load more &rarr;
        </button>
      )}
    </div>
  );
}

export default LoadMoreCard;
