import React, { Fragment, useEffect, useState } from "react";
import { Layout } from "@/layout/layout";
import { Header } from "@/sections/Header";
import Footer from "@/sections/Footer";
import axios from "axios";
import Head from "next/head";
import HeroCategory from "@/sections/Blog/Category/HeroCategoryIndex";
import ListCategoryIndex from "@/sections/Blog/Category/ListCategoryIndex";
import SkeletonList from "@/components/Blog/SkeletonList/SkeletonList";
import { AllCategoryResponse } from "@/types";

const Category = () => {
  const [data, setData] = useState<AllCategoryResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const res = await axios.get<AllCategoryResponse>("/api/getallcategory");
      setData(res.data);
      setIsLoading(false);
    } catch (err) {
      console.log(err);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (!data || isLoading) {
    return (
      <Fragment>
        <Layout>
          <Header show_blogHeader={true} />
          <div className="site-container py-8">
            <SkeletonList number={6} />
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
          <title>Categories — Blog</title>
        </Head>
        <Header show_blogHeader={true} />
        <main>
          <HeroCategory />
          <ListCategoryIndex data_category={data} />
        </main>
        <Footer hasAnim={false} />
      </Layout>
    </Fragment>
  );
};

export default Category;
