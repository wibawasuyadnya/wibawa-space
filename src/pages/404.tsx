import { Layout } from "@/layout/layout";
import Link from "next/link";
import Head from "next/head";
import Image from "next/image";
import imagesource from "@/assets/images/404-data/agussad.webp";
import { Header } from "@/sections/Header";
import Footer from "@/sections/Footer";
import { useRouter } from "next/router";

export default function FourOhFour() {
  const router = useRouter();

  return (
    <Layout>
      <Head>
        <title>Page Not Found — Agus Wibawa</title>
        <meta name="description" content="This page doesn't exist." />
      </Head>
      <Header show_errorHeader={true} />
      <main className="site-container py-16">
        <div className="flex items-center gap-6 mb-8">
          <h1 className="text-8xl font-bold text-gray-200 leading-none">404</h1>
          <Image
            src={imagesource}
            alt="Not found"
            className="w-16 h-16 rounded-full object-cover"
            placeholder="empty"
          />
        </div>
        <h2 className="text-[20px] font-bold text-gray-900 mb-4">Oops, looks like you&apos;re lost</h2>
        <p className="text-base text-gray-600 leading-relaxed mb-6">
          This page doesn&apos;t exist. It may have been removed or never existed in the first place.
        </p>
        <button
          onClick={() => router.back()}
          className="text-sm text-gray-500 underline decoration-gray-300 hover:decoration-gray-600 transition-all"
        >
          &larr; Go back
        </button>
        {" · "}
        <Link href="/" className="text-sm text-gray-500 underline decoration-gray-300 hover:decoration-gray-600 transition-all">
          Home
        </Link>
      </main>
      <Footer />
    </Layout>
  );
}
