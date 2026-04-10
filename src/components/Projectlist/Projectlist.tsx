import React, { useState } from "react";
import { SanityProject } from "@/types";

interface ProjectListProps {
  data_project: SanityProject[];
}

function ProjectList({ data_project }: ProjectListProps) {
  const [showAll, setShowAll] = useState<boolean>(false);
  const visible = showAll ? data_project : data_project.slice(0, 5);

  return (
    <div>
      <ul className="divide-y divide-gray-100">
        {visible.map((item, i) => (
          <li key={i} className="py-4">
            <div className="flex items-baseline justify-between gap-4">
              <a
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="text-base font-semibold text-gray-900 underline decoration-gray-400 hover:decoration-gray-700 transition-all"
              >
                {item.title}
              </a>
              {item.stack && item.stack.length > 0 && (
                <span className="text-sm text-gray-400 shrink-0 hidden sm:inline">
                  {item.stack.slice(0, 3).join(", ")}
                </span>
              )}
            </div>
            {item.desc && (
              <p className="text-sm text-gray-600 mt-1 leading-relaxed">{item.desc}</p>
            )}
          </li>
        ))}
      </ul>
      {!showAll && data_project.length > 5 && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-4 text-sm text-gray-500 underline decoration-gray-300 hover:decoration-gray-600 transition-all"
        >
          Show all {data_project.length} projects &rarr;
        </button>
      )}
    </div>
  );
}

export default ProjectList;
