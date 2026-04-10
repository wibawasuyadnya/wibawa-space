import { groq } from "next-sanity";
import { getClient } from "../../utils/sanity";
import type { NextApiRequest, NextApiResponse } from "next";

const authorQuery = groq`
  *[_type == "author" && slug.current == $slug] {
    _id,
    name,
    image{
      asset->{
        url
      }
    },
    pagination,
    profileimage{
      asset->{
        url
      }
    },
    bio,
  }[0]
`;

const postsQuery = groq`
  *[_type == "post" && author->_id == $authorId] {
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
    _createdAt
  } | order(_createdAt desc)
`;

export default async function getAuthor(req: NextApiRequest, res: NextApiResponse) {
  const { slug } = req.query;
  const client = getClient();

  const author = await client.fetch(authorQuery, { slug });

  if (!author) {
    res.status(404).json({ message: "Author not found" });
    return;
  }

  const posts = await client.fetch(postsQuery, { authorId: author._id });

  res.status(200).json({ author, posts });
}
