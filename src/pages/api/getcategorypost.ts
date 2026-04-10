import { groq } from "next-sanity";
import { getClient } from '@/utils/sanity';
import type { NextApiRequest, NextApiResponse } from "next";

const categoryQuery = groq`
  *[_type == "category" && slug.current == $slug] {
    _id,
    title,
    description
  }[0]
`;

const postsQuery = groq`
  *[_type == "post" && references($categoryRef)] {
    _id,
    title,
    slug,
    categories[]->{
      title,
      slug
    },
    body[]{
      ...,
      asset->{
        _id,
        url
      }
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
    _createdAt,
    _updatedAt
  } | order(_createdAt desc)
`;

export default async function getCategoryData(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query;

  try {
    const client = getClient();

    const category = await client.fetch(categoryQuery, { slug });

    if (!category) {
      res.status(404).json({ message: "Category not found" });
      return;
    }

    const posts = await client.fetch(postsQuery, { categoryRef: category._id });

    res.status(200).json({ category, posts });
  } catch (error) {
    console.error("Error fetching category and posts:", error);
    res.status(500).json({ message: "Error fetching category and posts" });
  }
}
