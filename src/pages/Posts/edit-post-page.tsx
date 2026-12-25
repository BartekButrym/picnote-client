import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { LoaderCircle } from "lucide-react";
import { getErrorMessage } from "@/api/get-error-message";
import { postQuery } from "@/features/posts/api/posts.api";
import { EditPostForm } from "@/features/posts/components/edit-post-form";

export const EditPostPage = () => {
  const { id } = useParams<{ id: string }>();
  const { data: post, isPending, error } = useQuery(postQuery(id!));

  if (isPending) {
    return <LoaderCircle className="mx-auto mt-10 h-6 w-6 animate-spin" />;
  }

  if (error) {
    return (
      <p className="p-5 text-red-500">
        {getErrorMessage(error, "Post not found")}
      </p>
    );
  }

  return (
    <div className="flex flex-col items-center gap-y-6 p-5">
      <h2 className="font-semibold">Edit post</h2>
      <EditPostForm key={post.updatedAt} post={post} />
    </div>
  );
};
