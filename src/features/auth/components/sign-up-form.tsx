import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { signupDefaultValues, signupSchema } from "@/validations/signup-schema";
import type { SignUpFieldValues } from "../types/sign-form.types";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { FieldError } from "@/components/custom/Form/field-error";
import { api, ApiError } from "@/api/client";
import { PATHS } from "@/constants/paths";
import { getErrorMessage } from "@/api/get-error-message";
import { SubmitButton } from "@/components/custom/Form/submit-button";
import { sessionQuery, type Session } from "@/lib/auth";

export const SignUpForm = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const methods = useForm<SignUpFieldValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: signupDefaultValues,
  });

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = methods;

  const onSubmit = async ({ email, password }: SignUpFieldValues) => {
    try {
      const user = await api<Session>("/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      queryClient.setQueryData(sessionQuery.queryKey, user);
      toast.success("Account created");
      navigate(PATHS.POSTS, { replace: true });
    } catch (error) {
      if (error instanceof ApiError && error.status === 409) {
        setError(
          "email",
          { message: "This email is already registered" },
          { shouldFocus: true },
        );
        return;
      }

      toast.error(getErrorMessage(error));
    }
  };

  return (
    <div className="w-full max-w-[420px]">
      <FormProvider {...methods}>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col gap-y-2"
          noValidate
        >
          <Field className="grid grid-rows-[auto_auto_1rem] gap-1.5">
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input {...register("email")} id="email" />
            <FieldError message={errors.email?.message} />
          </Field>

          <Field className="grid grid-rows-[auto_auto_1rem] gap-1.5">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <Input {...register("password")} id="password" type="password" />
            <FieldError message={errors.password?.message} />
          </Field>

          <Field className="grid grid-rows-[auto_auto_1rem] gap-1.5">
            <FieldLabel htmlFor="confirmPassword">Confirm Password</FieldLabel>
            <Input
              {...register("confirmPassword")}
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
            />
            <FieldError message={errors.confirmPassword?.message} />
          </Field>

          <SubmitButton label="Register" />
        </form>
      </FormProvider>
    </div>
  );
};
