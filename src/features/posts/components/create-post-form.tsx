import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldLabel } from "@/components/ui/field";
import { FieldError } from "@/components/custom/Form/field-error";
import { SubmitButton } from "@/components/custom/Form/submit-button";
import { getErrorMessage } from "@/api/get-error-message";
import { uploadToS3 } from "@/api/upload-to-s3";
import { postEditPath, postPath } from "@/constants/paths";
import {
  ALLOWED_IMAGE_TYPES,
  createPostSchema,
  postDefaultValues,
  type CreatePostValues,
  type PostFormInput,
} from "@/validations/post-schema";
import type { ImageContentType } from "../types/post.types";
import { createPost, postKeys } from "../api/posts.api";

export const CreatePostForm = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const methods = useForm<PostFormInput, unknown, CreatePostValues>({
    resolver: zodResolver(createPostSchema),
    defaultValues: postDefaultValues,
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit = async ({ title, description, image }: CreatePostValues) => {
    let postId: string | null = null;

    try {
      // 1. API: create the post (pending_upload) and get the presigned form
      const { post, upload } = await createPost({
        title,
        description,
        contentType: image.type as ImageContentType,
      });
      postId = post.id;

      // 2. Browser → S3, without going through Nest
      await uploadToS3(upload, image);

      await queryClient.invalidateQueries({ queryKey: postKeys.all });
      toast.success("Post created - processing the image…");
      navigate(postPath(post.id), { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error));
      // The post already exists but has no image: send the user to edit it and pick the image again
      if (postId) navigate(postEditPath(postId), { replace: true });
    }
  };

  return (
    <div className="w-full max-w-[560px]">
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-y-2"
          noValidate
        >
          <Field className="grid grid-rows-[auto_auto_1rem] gap-1.5">
            <FieldLabel htmlFor="title">Title</FieldLabel>
            <Input {...register("title")} id="title" />
            <FieldError message={errors.title?.message} />
          </Field>

          <Field className="grid grid-rows-[auto_auto_1rem] gap-1.5">
            <FieldLabel htmlFor="description">Description</FieldLabel>
            <Textarea {...register("description")} id="description" rows={6} />
            <FieldError message={errors.description?.message} />
          </Field>

          <Field className="grid grid-rows-[auto_auto_1rem] gap-1.5">
            <FieldLabel htmlFor="image">
              Image (JPEG, PNG, WebP, max 5 MB)
            </FieldLabel>
            <Input
              {...register("image")}
              id="image"
              type="file"
              accept={ALLOWED_IMAGE_TYPES.join(",")}
            />
            <FieldError message={errors.image?.message} />
          </Field>

          <SubmitButton label="Publish" />
        </form>
      </FormProvider>
    </div>
  );
};
