import { z } from "zod";
import type { ImageContentType } from "@/features/posts/types/post.types";

export const ALLOWED_IMAGE_TYPES: readonly ImageContentType[] = [
  "image/jpeg",
  "image/png",
  "image/webp",
];
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB

const title = z
  .string()
  .trim()
  .min(1, "Title is required")
  .max(200, "Title is too long");
const description = z
  .string()
  .trim()
  .min(1, "Description is required")
  .max(5000, "Description is too long");

const fileFromInput = z
  .custom<FileList | undefined>()
  .transform((files) => files?.[0]);

const validImage = z
  .instanceof(File, { message: "Image is required" })
  .refine(
    (f) => (ALLOWED_IMAGE_TYPES as readonly string[]).includes(f.type),
    "Allowed formats: JPEG, PNG, WebP",
  )
  .refine((f) => f.size <= MAX_IMAGE_BYTES, "Image cannot be larger than 5 MB");

export const createPostSchema = z.object({
  title,
  description,
  image: fileFromInput.pipe(validImage),
});

export const editPostSchema = z.object({
  title,
  description,
  image: fileFromInput.pipe(validImage.optional()),
});

export type PostFormInput = z.input<typeof createPostSchema>;
export type CreatePostValues = z.output<typeof createPostSchema>;
export type EditPostValues = z.output<typeof editPostSchema>;

export const postDefaultValues: PostFormInput = {
  title: "",
  description: "",
  image: undefined,
};
