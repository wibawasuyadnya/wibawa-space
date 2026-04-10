import React, { Fragment } from "react";
import LoadMoreCard from "@/components/Blog/Card/LoadMoreCard";
import SkeletonList from "@/components/Blog/SkeletonList/SkeletonList";
import useSWR from "swr";
import axios from "axios";
import { SanityPost } from "@/types";

const fetcher = async (url: string): Promise<SanityPost[]> => {
  const res = await axios.get(url);
  return res.data;
};

interface ListBlogProps {
  viewType: string;
  setViewType?: (viewType: string) => void;
}

export default function ListBlog({ }: ListBlogProps) {
  const { data: posts, error, isLoading } = useSWR<SanityPost[]>("/api/getallpost", fetcher);

  if (!posts && isLoading) {
    return (
      <div className="site-container py-8">
        <SkeletonList />
      </div>
    );
  }

  if (error) {
    return (
      <div className="site-container py-8">
        <p className="text-sm text-gray-500">Couldn&apos;t load posts. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="site-container py-6">
      <LoadMoreCard post_item={posts} />
    </div>
  );
}
