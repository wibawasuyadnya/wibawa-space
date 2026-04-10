import React from "react";
import { data } from "@/data/data";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="site-container py-10 border-t border-gray-100">
      <h2 className="text-[20px] font-bold text-gray-900 mb-5">Who am I?</h2>
      <div className="space-y-4 text-base text-gray-700 leading-relaxed">
        <p>
          I&apos;m{" "}
          <a
            href="https://twitter.com/justdynamicnerd"
            target="_blank"
            rel="noreferrer"
            className="font-medium underline decoration-gray-400 hover:decoration-gray-700 transition-all"
          >
            @aguswibawa
          </a>
          , a passionate software designer and engineer based in Bali, Indonesia.
        </p>
        <p>
          I specialize in building visually stunning and performant interfaces using modern
          technologies — React, Next.js, TypeScript, Node.js, and more.
        </p>
        <p>
          I&apos;ve been doing this professionally since 2020, starting as a web designer and
          growing into a full-stack developer. Right now I&apos;m focused on building great
          products and sharing what I learn along the way.
        </p>
        <p>
          Curious about what I&apos;ve built? Check out my{" "}
          <a href="#projects" className="font-medium underline decoration-gray-400 hover:decoration-gray-700 transition-all">
            projects
          </a>{" "}
          or read my{" "}
          <Link href="/blog" className="font-medium underline decoration-gray-400 hover:decoration-gray-700 transition-all">
            blog
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
