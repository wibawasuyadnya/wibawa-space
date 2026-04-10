export interface SanitySlug {
  current: string;
  _type?: string;
}

export interface SanityImageAsset {
  url: string;
  _id?: string;
}

export interface SanityImage {
  asset: SanityImageAsset;
}

export interface SanityBlock {
  _type: string;
  _key?: string;
  children?: Array<{ text: string; _type: string; _key?: string }>;
  asset?: SanityImageAsset;
  alt?: string;
  url?: string;
  [key: string]: unknown;
}

export interface SanityCategory {
  _id: string;
  title: string;
  slug: SanitySlug;
  description?: string;
  posts?: SanityPost[];
}

export interface SanityAuthor {
  _id?: string;
  name: string;
  slug: SanitySlug;
  pagination?: string[];
  image: SanityImage;
  bio?: SanityBlock[];
  profileimage?: SanityImage;
}

export interface SanityPost {
  _id: string;
  title: string;
  slug: SanitySlug;
  categories: SanityCategory[];
  author: SanityAuthor;
  featuredImage?: SanityImage;
  body: SanityBlock[];
  _createdAt: string;
  _updatedAt?: string;
  publishedAt?: string;
}

export interface SanityProject {
  id?: string;
  title: string;
  desc: string;
  stack: string[];
  link: string;
}

export interface CategoryWithPosts extends SanityCategory {
  posts: SanityPost[];
}

export interface AllCategoryResponse {
  categories: CategoryWithPosts[];
}

export interface CategoryPostResponse {
  category: SanityCategory;
  posts: SanityPost[];
}

export interface AuthorPostResponse {
  author: SanityAuthor;
  posts: SanityPost[];
}
