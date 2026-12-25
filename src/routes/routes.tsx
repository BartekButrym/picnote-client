import { createBrowserRouter, redirect } from "react-router";
import { PATHS } from "@/constants/paths";
import { guestOnlyLoader, protectedLoader, rootRedirectLoader } from "./guards";
import { RootLayout } from "@/components/layout/RootLayout/root-layout";
import { ContentLayout } from "@/components/layout/ContentLayout/content-layout";
import { Loader } from "@/components/custom/Loader/loader";
import { RegisterPage } from "@/pages/Register/register-page";
import { LoginPage } from "@/pages/Login/login-page";
import { PostsPage } from "@/pages/Posts/posts-page";
import { CreatePostPage } from "@/pages/Posts/create-posts-page";
import { PostDetailsPage } from "@/pages/Posts/post-details-page";
import { EditPostPage } from "@/pages/Posts/edit-post-page";

export const router = createBrowserRouter([
  {
    path: PATHS.ROOT,
    Component: RootLayout,
    HydrateFallback: Loader,
    children: [
      // "/" → /posts or /register, depending on the session
      { index: true, loader: rootRedirectLoader },

      // Guests only
      {
        loader: guestOnlyLoader,
        children: [
          { path: PATHS.REGISTER, Component: RegisterPage },
          { path: PATHS.LOGIN, Component: LoginPage },
        ],
      },

      // Logged-in users only (Header + Sidebar)
      {
        loader: protectedLoader,
        Component: ContentLayout,
        children: [
          { path: PATHS.POSTS, Component: PostsPage },
          { path: PATHS.POST_NEW, Component: CreatePostPage },
          { path: PATHS.POST_DETAILS, Component: PostDetailsPage },
          { path: PATHS.POST_EDIT, Component: EditPostPage },
        ],
      },

      // Unknown paths → back to "/", which redirects again
      { path: "*", loader: () => redirect(PATHS.ROOT) },
    ],
  },
]);
