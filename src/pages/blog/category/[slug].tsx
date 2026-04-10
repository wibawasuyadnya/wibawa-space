import { useRouter } from "next/router";
import React, { Fragment, useState } from "react";
import useSWR from "swr";
import axios from "axios";
import Footer from "@/sections/Footer";
import { Layout } from "@/layout/layout";
import { Header } from "@/sections/Header";
import SkeletonList from "@/components/Blog/SkeletonList/SkeletonList";
import HeroCategorySlug from "@/sections/Blog/Category/Slug/HeroCategorySlug";
import ListCategoryPostSlug from "@/sections/Blog/Category/Slug/ListCategoryPostSlug";
import Head from "next/head";
import { CategoryPostResponse } from "@/types";

const fetcher = async (url: string) => {
  try {
    const res = await axios.get(url);
    return res.data;
  } catch (err) {
    console.log(err);
  }
};

export default function CategoryPage() {
  const router = useRouter();
  const { slug } = router.query;
  const [viewType] = useState<string>("list");

  const {
    data: categoryData,
    isLoading: categoryLoading,
  } = useSWR<CategoryPostResponse>(`/api/getcategorypost?slug=${slug}`, fetcher);

  if (!categoryData || categoryLoading) {
    return (
      <Fragment>
        <Layout>
          <Header show_blogHeader={true} />
          <div className="site-container py-8">
            <div className="animate-pulse mb-8">
              <div className="h-4 bg-gray-100 rounded w-16 mb-3" />
              <div className="h-6 bg-gray-200 rounded w-48 mb-2" />
              <div className="h-3 bg-gray-100 rounded w-full" />
            </div>
            <SkeletonList />
          </div>
          <Footer hasAnim={false} />
        </Layout>
      </Fragment>
    );
  }

  return (
    <Fragment>
      <Layout>
        <Head>
          <title>{categoryData.category.title} — Blog</title>
        </Head>
        <Header show_blogHeader={true} />
        <main>
          <HeroCategorySlug
            categoryData={categoryData.category}
            viewType={viewType}
            setViewType={() => {}}
          />
          <ListCategoryPostSlug
            viewType={viewType}
            data_posts={categoryData.posts}
          />
        </main>
        <Footer hasAnim={false} />
      </Layout>
    </Fragment>
  );
}
