import React, { Fragment, useState } from "react";
import { Layout } from "@/layout/layout";
import BlogHero from "@/sections/Blog/HeroBlog";
import ListBlog from "@/sections/Blog/ListBlog";
import { Header } from "@/sections/Header";
import Footer from "@/sections/Footer";
import Head from "next/head";

export default function Blog() {
  const [viewType, setViewType] = useState<string>("list");
  return (
    <Fragment>
      <Layout>
        <Head>
          <title>Blog — Agus Wibawa</title>
          <meta name="description" content="Writing about software, design, and development." />
        </Head>
        <Header show_blogHeader={true} />
        <main>
          <BlogHero viewType={viewType} setViewType={setViewType} />
          <ListBlog viewType={viewType} setViewType={setViewType} />
        </main>
        <Footer hasAnim={false} />
      </Layout>
    </Fragment>
  );
}
