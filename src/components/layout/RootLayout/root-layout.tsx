import { Outlet } from "react-router";
import { Header } from "@/components/custom/Header/header";
import { Main } from "@/components/layout/Main/main";

export const RootLayout = () => (
  <div className="min-h-svh flex flex-col">
    <Header />
    <Main>
      <Outlet />
    </Main>
  </div>
);
