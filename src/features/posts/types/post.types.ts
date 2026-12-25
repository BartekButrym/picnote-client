import type { PresignedUpload } from "@/api/upload-to-s3";

export type PostStatus = "pending_upload" | "ready" | "failed";

export type Post = {
  id: string;
  authorId: string;
  title: string;
  description: string;
  status: PostStatus;
  createdAt: string;
  updatedAt: string;
  imageUrl: string | null;
  thumbUrl: string | null;
};

export type FeedPost = {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  author: { id: string; email: string };
  imageUrl: string;
  thumbUrl: string;
};

export type ImageContentType = "image/jpeg" | "image/png" | "image/webp";

export type CreatePostBody = {
  title: string;
  description: string;
  contentType: ImageContentType;
};

export type UpdatePostBody = Partial<CreatePostBody>;

export type CreatePostResponse = {
  post: { id: string; status: PostStatus };
  upload: PresignedUpload;
};

export type UpdatePostResponse = {
  post: Post;
  upload: PresignedUpload | null;
};
