import { Backdrop } from "./backdrop";
import { Spinner } from "./spinner";

export const Loader = () => (
  <Backdrop>
    <Spinner />
  </Backdrop>
);
