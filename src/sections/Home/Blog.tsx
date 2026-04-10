import React, { useState, useEffect, Fragment } from "react";
import axios from "axios";
import Link from "next/link";
import BlogListCard from "@/components/Home/BlogPostCard";
import { SanityPost } from "@/types";

function Blog() {
  const [posts, setPosts] = useState<SanityPost[]>([]);
  const [loadingPosts, setLoadingPosts] = useState<boolean>(false);
  const [errorPosts, setErrorPosts] = useState<boolean>(false);

  const fetchPosts = async (): Promise<void> => {
    setLoadingPosts(true);
    try {
      const res = await axios.get("/api/getlatestpost");
      setPosts(res.data);
      setErrorPosts(false);
      setLoadingPosts(false);
    } catch (err) {
      console.log(err);
      setErrorPosts(true);
      setLoadingPosts(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <section className="site-container py-10 border-t border-gray-100">
      <h2 className="text-[20px] font-bold text-gray-900 mb-5">Latest posts</h2>
      {errorPosts && (
        <p className="text-sm text-gray-500">Couldn&apos;t load posts. Please try again later.</p>
      )}
      {loadingPosts && (
        <p className="text-sm text-gray-400">Loading...</p>
      )}
      {!loadingPosts && !errorPosts && (
        <BlogListCard data_posts={posts} />
      )}
      {!loadingPosts && !errorPosts && posts.length > 0 && (
        <div className="mt-4">
          <Link
            href="/blog"
            className="text-sm text-gray-500 underline decoration-gray-300 hover:decoration-gray-600 transition-all"
          >
            See all posts &rarr;
          </Link>
        </div>
      )}
    </section>
  );
}

export default Blog;
