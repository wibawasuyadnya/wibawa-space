import { groq } from "next-sanity";
import { getClient } from "../../utils/sanity";
import type { NextApiRequest, NextApiResponse } from "next";

const allProjectsQuery = groq`*[_type == "project"] | order(_createdAt desc){
  id,
  title,
  desc,
  stack,
  link
}`;

export default async function sanityGetProject(req: NextApiRequest, res: NextApiResponse) {
  const client = getClient();
  const allProjects = await client.fetch(allProjectsQuery);

  res.status(200).json(allProjects);
}
