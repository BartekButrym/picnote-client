import { Outlet } from "react-router";

export const ContentLayout = () => (
  <div style={{ height: "100%" }}>
    <div>Sidebar</div>
    <main>
      <Outlet />
    </main>
  </div>
);
