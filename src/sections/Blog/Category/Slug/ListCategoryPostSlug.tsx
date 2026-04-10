import React from "react";
import LoadMoreCard from "@/components/Blog/Card/LoadMoreCard";
import { SanityPost } from "@/types";

interface ListCategoryPostSlugProps {
  data_posts: SanityPost[];
  viewType: string;
}

const ListCategoryPostSlug = ({ data_posts }: ListCategoryPostSlugProps) => {
  return (
    <div className="site-container py-6">
      <LoadMoreCard post_item={data_posts} />
    </div>
  );
};

export default ListCategoryPostSlug;
