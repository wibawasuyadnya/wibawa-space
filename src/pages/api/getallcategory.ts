import { groq } from 'next-sanity';
import { getClient } from '@/utils/sanity';
import type { NextApiRequest, NextApiResponse } from 'next';

const queryCategory = groq`
  *[_type == 'category']{
    _id,
    title,
    slug,
    description
  }`;

const queryPostCategory = groq`
  *[_type == 'post' && references($categoryRef)]{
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
  } | order(_createdAt desc) [0...4]`;

export default async function getallcategory(req: NextApiRequest, res: NextApiResponse) {
  try {
    const client = getClient();
    const categories = await client.fetch(queryCategory);

    if (!categories) {
      res.status(404).json({ message: "Category not found" });
      return;
    }

    const posts = await client.fetch(queryPostCategory, {
      categoryRef: categories.map((category: any) => category._id)
    });

    const categoriesWithPosts = categories.map((category: any) => {
      const categoryPosts = posts.filter((post: any) => {
        return post.categories.some((cat: any) => cat.title === category.title);
      });

      return {
        ...category,
        posts: categoryPosts,
      };
    });

    res.status(200).json({ categories: categoriesWithPosts });
  } catch (error) {
    console.error("Error fetching category and posts:", error);
    res.status(500).json("Forbidden!");
  }
}
