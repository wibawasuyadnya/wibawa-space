import { groq } from "next-sanity";
import { getClient } from "../../utils/sanity";
import type { NextApiRequest, NextApiResponse } from "next";

const allPostQuery = groq`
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
  } | order(_createdAt desc)
`;

export default async function getallpost(req: NextApiRequest, res: NextApiResponse) {
  const client = getClient();
  const allPost = await client.fetch(allPostQuery);

  res.status(200).json(allPost);
}
