import { queryOptions } from "@tanstack/react-query";
import { api, ApiError } from "@/api/client";
import type {
  CreatePostBody,
  CreatePostResponse,
  FeedPost,
  Post,
  UpdatePostBody,
  UpdatePostResponse,
} from "../types/post.types";

export const postKeys = {
  all: ["posts"] as const,
  feed: () => [...postKeys.all, "feed"] as const,
  mine: () => [...postKeys.all, "mine"] as const,
  detail: (id: string) => [...postKeys.all, "detail", id] as const,
};

export const createPost = (body: CreatePostBody) =>
  api<CreatePostResponse>("/posts", {
    method: "POST",
    body: JSON.stringify(body),
  });

export const updatePost = (id: string, body: UpdatePostBody) =>
  api<UpdatePostResponse>(`/posts/${id}`, {
    method: "PATCH",
    body: JSON.stringify(body),
  });

export const deletePost = (id: string) =>
  api<void>(`/posts/${id}`, { method: "DELETE" });

export const feedQuery = queryOptions({
  queryKey: postKeys.feed(),
  queryFn: () => api<FeedPost[]>("/posts"),
});

export const myPostsQuery = queryOptions({
  queryKey: postKeys.mine(),
  queryFn: () => api<Post[]>("/posts/mine"),
});

export const postQuery = (id: string) =>
  queryOptions({
    queryKey: postKeys.detail(id),
    queryFn: () => api<Post>(`/posts/${id}`),
    refetchInterval: (query) =>
      query.state.data?.status === "pending_upload" ? 2000 : false,
    retry: (count, error) =>
      !(error instanceof ApiError && error.status === 404) && count < 3,
  });
