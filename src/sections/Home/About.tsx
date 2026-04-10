import React from "react";
import { data, timelineData } from "@/data/data";

interface AboutProps {
  AboutAnimation?: unknown;
  trigerElement?: unknown;
}

export default function About({ }: AboutProps) {
  return (
    <section id="about" className="site-container py-10 border-t border-gray-100">
      <h2 className="text-[20px] font-bold text-gray-900 mb-5">About me</h2>
      <p className="text-base text-gray-700 leading-relaxed mb-6">
        {data.about.desc}
      </p>
      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-widest mb-4">Timeline</h3>
      <div className="space-y-3">
        {timelineData.map((item, i) => (
          <div key={i} className="flex gap-6 text-base text-gray-700">
            <span className="font-semibold text-gray-900 w-12 shrink-0">{item.year}</span>
            <span>{item.desc}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
