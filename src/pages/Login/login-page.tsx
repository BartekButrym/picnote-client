import { Link } from "react-router";
import { PATHS } from "@/constants/paths";
import { SignInForm } from "@/features/auth/components/sign-in-form";

export const LoginPage = () => {
  return (
    <div className="h-full flex flex-col justify-center items-center gap-y-6">
      <div className="flex flex-col gap-y-2">
        <h2 className="text-center font-semibold">Sign In</h2>
        <p className="text-muted-foreground text-sm">Sign in to your account</p>
      </div>

      <SignInForm />

      <p className="text-sm text-muted-foreground">
        No account yet?&nbsp;
        <Link
          to={PATHS.REGISTER}
          className="text-sm font-semibold text-cyan-600"
        >
          Sign Up
        </Link>
        &nbsp;now.
      </p>
    </div>
  );
};
