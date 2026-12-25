import { Link } from "react-router";
import { PATHS } from "@/constants/paths";
import { SignUpForm } from "@/features/auth/components/sign-up-form";

export const RegisterPage = () => {
  return (
    <div className="h-full flex flex-col justify-center items-center gap-y-6">
      <div className="flex flex-col gap-y-2">
        <h2 className="text-center font-semibold">Sign Up</h2>
        <p className="text-muted-foreground text-sm">
          Create an account to get started
        </p>
      </div>

      <SignUpForm />

      <p className="text-sm text-muted-foreground">
        Have an account?&nbsp;
        <Link to={PATHS.LOGIN} className="text-sm font-semibold text-cyan-600">
          Sign In
        </Link>
        &nbsp;now.
      </p>
    </div>
  );
};
