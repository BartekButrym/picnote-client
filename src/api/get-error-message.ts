import { ApiError } from "./client";
import { S3UploadError } from "./upload-to-s3";

type NestErrorBody = { message?: string | string[] };

export const getErrorMessage = (
  error: unknown,
  fallback = "Something went wrong",
) => {
  if (error instanceof ApiError) {
    const msg = (error.body as NestErrorBody | null)?.message;

    if (Array.isArray(msg)) return msg[0] ?? fallback;

    if (typeof msg === "string") return msg;
  }

  if (error instanceof S3UploadError) {
    switch (error.code) {
      case "EntityTooLarge":
        return "Image is larger than 5 MB";
      case "AccessDenied":
        return "Upload link expired or is invalid - try again";
      default:
        return `Image upload failed (${error.code ?? error.status})`;
    }
  }

  if (error instanceof TypeError) {
    return "Network error - check your connection";
  }

  return fallback;
};
