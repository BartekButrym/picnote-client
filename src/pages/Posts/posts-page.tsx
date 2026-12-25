import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { PATHS, postPath } from "@/constants/paths";
import { Button, buttonVariants } from "@/components/ui/button";
import { feedQuery } from "@/features/posts/api/posts.api";
import { getErrorMessage } from "@/api/get-error-message";
import { dateFormat } from "@/lib/utils";

export const PostsPage = () => {
  const {
    data: posts,
    isPending,
    error,
    refetch,
    isFetching,
  } = useQuery(feedQuery);

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between p-5">
        <h1 className="text-xl font-semibold">Posts</h1>
        <Link to={PATHS.POST_NEW} className={buttonVariants()}>
          New post
        </Link>
      </div>

      {isPending ? (
        <LoaderCircle className="mx-auto mt-10 h-6 w-6 animate-spin" />
      ) : error ? (
        <div className="flex flex-col items-center gap-3 p-5">
          <p className="text-red-500">
            {getErrorMessage(error, "Could not load posts")}
          </p>
          <Button
            className={buttonVariants({ variant: "outline" })}
            onClick={() => refetch()}
            disabled={isFetching}
          >
            Try again
          </Button>
        </div>
      ) : posts.length === 0 ? (
        <p className="p-5 text-center text-gray-400">No posts yet.</p>
      ) : (
        <ul className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-8 p-5 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.id}>
              <Link to={postPath(post.id)} className="block h-full">
                <article className="flex h-full flex-col gap-y-3">
                  <h2 className="text-xl font-semibold">{post.title}</h2>
                  <p className="text-sm text-gray-400">
                    {post.author.email} ·{" "}
                    <time dateTime={post.createdAt}>
                      {dateFormat.format(new Date(post.createdAt))}
                    </time>
                  </p>
                  <img
                    loading="lazy"
                    src={post.thumbUrl}
                    alt={post.title}
                    className="aspect-4/3 w-full rounded-lg object-cover"
                  />
                </article>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
