import React from "react";
import LoadMoreCard from "@/components/Blog/Card/LoadMoreCard";
import { SanityPost } from "@/types";

interface ListAuthorProps {
  viewType: string;
  data_posts: SanityPost[];
}

const ListAuthor = ({ data_posts }: ListAuthorProps) => {
  return (
    <div className="site-container py-6">
      <LoadMoreCard post_item={data_posts} />
    </div>
  );
};

export default ListAuthor;
