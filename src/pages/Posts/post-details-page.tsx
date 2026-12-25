import { Link, useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { getErrorMessage } from "@/api/get-error-message";
import { buttonVariants } from "@/components/ui/button";
import { postEditPath } from "@/constants/paths";
import { sessionQuery } from "@/lib/auth";
import { postQuery } from "@/features/posts/api/posts.api";

export const PostDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: session } = useQuery(sessionQuery);
  const { data: post, isPending, error } = useQuery(postQuery(id!));

  if (isPending)
    return <LoaderCircle className="mx-auto mt-10 h-6 w-6 animate-spin" />;
  if (error)
    return (
      <p className="p-5 text-red-500">
        {getErrorMessage(error, "Post not found")}
      </p>
    );

  return (
    <article className="mx-auto flex max-w-3xl flex-col gap-y-4 p-5">
      <div className="flex items-center justify-between gap-x-4">
        <h2 className="text-xl font-semibold">{post.title}</h2>
        {session?.id === post.authorId && (
          <Link
            to={postEditPath(post.id)}
            className={buttonVariants({ variant: "outline" })}
          >
            Edit
          </Link>
        )}
      </div>

      {post.status === "pending_upload" && (
        <p className="flex items-center gap-x-2 text-sm text-muted-foreground">
          <LoaderCircle className="h-4 w-4 animate-spin" /> Processing image…
        </p>
      )}
      {post.status === "failed" && (
        <p className="text-sm text-red-500">
          Image processing failed. Edit the post and upload a different image.
        </p>
      )}
      {post.imageUrl && (
        <img
          src={post.imageUrl}
          alt={post.title}
          className="w-full rounded-lg"
        />
      )}

      <p className="whitespace-pre-wrap">{post.description}</p>
    </article>
  );
};
