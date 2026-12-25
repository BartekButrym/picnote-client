import type { PropsWithChildren } from "react";

export const Main = ({ children }: PropsWithChildren) => (
  <main className="flex-1 flex justify-center">
    <div className="w-7xl">{children}</div>
  </main>
);
