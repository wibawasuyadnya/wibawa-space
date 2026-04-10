import React, { Fragment } from "react";
import { Layout } from "@/layout/layout";
import { Header } from "@/sections/Header";
import Head from "next/head";
import Hero from "@/sections/Home/Hero";
import About from "@/sections/Home/About";
import Tools from "@/sections/Home/Tools";
import Project from "@/sections/Home/Project";
import Contact from "@/sections/Home/Contact";
import Blog from "@/sections/Home/Blog";
import Footer from "@/sections/Footer";

export default function Home() {
  return (
    <Fragment>
      <Layout>
        <Head>
          <meta charSet="UTF-8" />
          <meta name="description" content="Portfolio of Agus Wibawa — software designer and engineer based in Bali." />
          <meta name="keywords" content="Portfolio, WebApp, Agus Wibawa" />
          <meta name="author" content="Agus Wibawa" />
          <meta property="og:title" content="Agus Wibawa" />
          <meta property="og:description" content="Software designer and engineer based in Bali." />
          <meta property="og:type" content="website" />
          <meta property="og:url" content="https://aguswibawa.com" />
          <meta property="og:image" content="/logoAW.webp" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Agus Wibawa" />
          <meta name="twitter:description" content="Software designer and engineer based in Bali." />
          <meta name="robots" content="index, follow" />
          <title>Agus Wibawa</title>
        </Head>
        <Header show_defaultHeader={true} />
        <main>
          <Hero />
          <About />
          <Project />
          <Blog />
          <Tools />
          <Contact />
        </main>
        <Footer />
      </Layout>
    </Fragment>
  );
}
