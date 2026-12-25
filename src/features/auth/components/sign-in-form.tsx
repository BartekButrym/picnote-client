import { useNavigate } from "react-router";
import { useQueryClient } from "@tanstack/react-query";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { signinDefaultValues, signinSchema } from "@/validations/signin-schema";
import { PATHS } from "@/constants/paths";
import type { SignInFieldValues } from "../types/sign-form.types";
import { api, ApiError } from "@/api/client";
import { Input } from "@/components/ui/input";
import { Field, FieldLabel } from "@/components/ui/field";
import { FieldError } from "@/components/custom/Form/field-error";
import { getErrorMessage } from "@/api/get-error-message";
import { SubmitButton } from "@/components/custom/Form/submit-button";
import { sessionQuery, type Session } from "@/lib/auth";

export const SignInForm = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const methods = useForm<SignInFieldValues>({
    resolver: zodResolver(signinSchema),
    defaultValues: signinDefaultValues,
  });

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = methods;

  const onSubmit = async ({ email, password }: SignInFieldValues) => {
    try {
      const user = await api<Session>("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      queryClient.setQueryData(sessionQuery.queryKey, user);
      toast.success("You have successfully logged in");
      navigate(PATHS.POSTS, { replace: true });
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        setError("root", { message: "Invalid credentials" });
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

          <Field className="grid grid-rows-[auto_1rem] gap-1.5">
            <SubmitButton label="Log In" />
            <FieldError message={errors.root?.message} />
          </Field>
        </form>
      </FormProvider>
    </div>
  );
};
