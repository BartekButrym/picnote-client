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
import { postPath } from "@/constants/paths";
import {
  ALLOWED_IMAGE_TYPES,
  editPostSchema,
  type EditPostValues,
  type PostFormInput,
} from "@/validations/post-schema";
import type { ImageContentType, Post } from "../types/post.types";
import { postKeys, updatePost } from "../api/posts.api";

type EditPostFormProps = { post: Post };

export const EditPostForm = ({ post }: EditPostFormProps) => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const methods = useForm<PostFormInput, unknown, EditPostValues>({
    resolver: zodResolver(editPostSchema),
    defaultValues: {
      title: post.title,
      description: post.description,
      image: undefined,
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = methods;

  const onSubmit = async ({ title, description, image }: EditPostValues) => {
    try {
      const { upload } = await updatePost(post.id, {
        title,
        description,
        ...(image && { contentType: image.type as ImageContentType }),
      });

      if (upload && image) await uploadToS3(upload, image);

      await queryClient.invalidateQueries({ queryKey: postKeys.all });
      toast.success(
        image ? "Post updated - processing the new image…" : "Post updated",
      );
      navigate(postPath(post.id), { replace: true });
    } catch (error) {
      toast.error(getErrorMessage(error));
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

          {post.thumbUrl && (
            <img
              src={post.thumbUrl}
              alt="Current image"
              className="h-24 w-24 rounded-md object-cover"
            />
          )}

          <Field className="grid grid-rows-[auto_auto_1rem] gap-1.5">
            <FieldLabel htmlFor="image">New image (optional)</FieldLabel>
            <Input
              {...register("image")}
              id="image"
              type="file"
              accept={ALLOWED_IMAGE_TYPES.join(",")}
            />
            <FieldError message={errors.image?.message} />
          </Field>

          <SubmitButton label="Save" />
        </form>
      </FormProvider>
    </div>
  );
};
