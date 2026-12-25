import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { GraphRing } from "lucide-react";
import { sessionQuery } from "@/lib/auth";
import { ThemeSwitcher } from "@/components/theme/theme-switcher";
import { PATHS } from "@/constants/paths";
import { buttonVariants } from "@/components/ui/button";
import { LogoutButton } from "@/features/auth/components/logout-button";

export const Header = () => {
  const { data: session } = useQuery(sessionQuery);

  const navItems = session ? (
    <LogoutButton />
  ) : (
    <>
      <Link
        to={PATHS.REGISTER}
        className={buttonVariants({ variant: "outline" })}
      >
        Sign Up
      </Link>
      <Link to={PATHS.LOGIN} className={buttonVariants({ variant: "default" })}>
        Sign In
      </Link>
    </>
  );

  return (
    <nav
      className="
        supports-backdrop-blur:bg-background/60
        border-b bg-background/95 backdrop-blur
        w-full flex justify-center py-2.5 px-5
      "
    >
      <div className="w-7xl flex justify-between">
        <div className="flex items-center gap-x-2">
          <GraphRing />
          <h1 className="text-lg font-semibold">Picnote</h1>
        </div>

        <div className="flex items-center gap-x-2">
          <ThemeSwitcher />
          {navItems}
        </div>
      </div>
    </nav>
  );
};
