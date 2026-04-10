import axios from "axios";
import { useRouter } from "next/router";
import useSWR from "swr";
import Image from 'next/image';
import { SanityPost } from "@/types";

const fetcher = (url: string) => axios.get(url).then((res) => res.data);

function BlogPost() {
  const router = useRouter();
  const { slug } = router.query;

  const {
    data: post,
    error,
    isLoading,
  } = useSWR<SanityPost>(`/api/getdetailpost?slug=${slug}`, fetcher);

  if (error) return <div>Failed to load post</div>;
  if (isLoading) return <div>Loading...</div>;
  if (!post) return null;

  return (
    <div>
      <h1>{post.title}</h1>
      {post.body.map((content) => {
        return (
          <div key={content._key}>
            {content._type === "block" && (
              <>
                <p>{content.children?.[0]?.text}</p>
              </>
            )}
            {content._type === "image" && content.asset && (
              <Image width={600} height={600} src={content.asset.url} alt={""} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default BlogPost;
