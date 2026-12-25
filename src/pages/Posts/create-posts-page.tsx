import { CreatePostForm } from "@/features/posts/components/create-post-form";

export const CreatePostPage = () => (
  <div className="flex flex-col items-center gap-y-6 p-5">
    <h2 className="font-semibold">New post</h2>
    <CreatePostForm />
  </div>
);
