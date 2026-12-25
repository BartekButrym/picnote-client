import { Suspense, type PropsWithChildren } from "react";
import { Loader } from "../Loader/loader";

export const SuspenseLoader = ({ children }: PropsWithChildren) => (
  <Suspense fallback={<Loader />}>{children}</Suspense>
);
