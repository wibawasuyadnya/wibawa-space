import React, { useState } from "react";
import useSWR from "swr";
import axios from "axios";
import { useRouter } from "next/router";
import { Layout } from "@/layout/layout";
import { Header } from "@/sections/Header";
import HeroAuthor from "@/sections/Blog/Author/HeroAuthor";
import ListAuthor from "@/sections/Blog/Author/ListAuthor";
import SkeletonList from "@/components/Blog/SkeletonList/SkeletonList";
import Footer from "@/sections/Footer";
import Head from "next/head";
import { AuthorPostResponse } from "@/types";

const fetcher = (url: string) => axios.get(url).then((res) => res.data);

function AuthorPage() {
  const router = useRouter();
  const { slug } = router.query;
  const [viewType] = useState<string>("list");

  const { data: author, isLoading: authorLoading } = useSWR<AuthorPostResponse>(
    `/api/getauthorpost?slug=${slug}`,
    fetcher
  );

  if (!author || authorLoading) {
    return (
      <Layout>
        <Header show_blogHeader={true} />
        <div className="site-container py-8">
          <div className="animate-pulse">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-gray-200 rounded-full" />
              <div>
                <div className="h-5 bg-gray-200 rounded w-40 mb-1" />
                <div className="h-3 bg-gray-100 rounded w-24" />
              </div>
            </div>
            <div className="border-t border-gray-100 pt-6">
              <SkeletonList />
            </div>
          </div>
        </div>
        <Footer hasAnim={false} />
      </Layout>
    );
  }

  return (
    <Layout>
      <Head>
        <title>{author.author.name} — Blog</title>
      </Head>
      <Header show_blogHeader={true} />
      <main>
        <HeroAuthor viewType={viewType} setViewType={() => {}} data_author={author} />
        <ListAuthor viewType={viewType} data_posts={author.posts} />
      </main>
      <Footer hasAnim={false} />
    </Layout>
  );
}

export default AuthorPage;
