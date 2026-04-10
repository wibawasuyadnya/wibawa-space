import { groq } from "next-sanity";
import { getClient } from "@/utils/sanity";
import type { NextApiRequest, NextApiResponse } from "next";

const recentPostQuery = groq`
  *[_type == "post"]{
    _id,
    title,
    slug,
    categories[]->{
      title,
      _id,
      slug
    },
    author->{
      name,
      slug,
      pagination,
      image{
        asset->{
          url
        }
      }
    },
    featuredImage,
    body[]{
      ...,
      asset->{
        _id,
        url
      }
    },
    _createdAt
  } | order(_createdAt desc) [0...4]
`;

export default async function getlatestpost(req: NextApiRequest, res: NextApiResponse) {
  const client = getClient();
  const allPost = await client.fetch(recentPostQuery);

  res.status(200).json(allPost);
}
