import { RouterProvider } from "react-router/dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { SuspenseLoader } from "@/components/custom/SuspenseLoader/suspense-loader";
import { router } from "@/routes/routes";
import { queryClient } from "@/lib/query-client";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SuspenseLoader>
        <RouterProvider router={router} />
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 4000,
            style: {
              fontWeight: 600,
            },
          }}
        />
      </SuspenseLoader>
    </QueryClientProvider>
  );
}

export default App;
