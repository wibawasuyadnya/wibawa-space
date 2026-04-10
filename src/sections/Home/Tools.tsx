import React from "react";
import { data } from "@/data/data";

interface ToolsProps {
  TechAnimation?: unknown;
  triggerElement?: unknown;
}

export default function Tools({ }: ToolsProps) {
  return (
    <section id="tools" className="site-container py-10 border-t border-gray-100">
      <h2 className="text-[20px] font-bold text-gray-900 mb-5">Technologies</h2>
      <p className="text-base text-gray-700 leading-relaxed mb-6">
        {data.tools.desc}
      </p>
      <div className="space-y-3">
        {data.tools.skills.map((item, i) => (
          <p key={i} className="text-base text-gray-700 leading-relaxed">
            <span className="font-semibold text-gray-900">{item.titleSkill}:</span>
            {item.descSkill}
          </p>
        ))}
      </div>
    </section>
  );
}
