import React from "react";
import Image from "next/image";
import { AuthorPostResponse } from "@/types";

interface HeroAuthorProps {
  data_author: AuthorPostResponse;
  viewType: string;
  setViewType: (viewType: string) => void;
}

export default function HeroAuthor({ data_author }: HeroAuthorProps) {
  const { author } = data_author;

  return (
    <div className="site-container pt-8 pb-6 border-b border-gray-100">
      <div className="flex items-center gap-4 mb-4">
        {author.image?.asset?.url && (
          <Image
            src={author.image.asset.url}
            alt={author.name}
            width={52}
            height={52}
            className="rounded-full object-cover w-[52px] h-[52px]"
          />
        )}
        <div>
          <h1 className="text-[20px] font-bold text-gray-900">{author.name}</h1>
          {author.pagination && (
            <p className="text-sm text-gray-500 mt-0.5">{author.pagination}</p>
          )}
        </div>
      </div>
    </div>
  );
}
