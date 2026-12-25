export const PATHS = {
  ROOT: "/",
  REGISTER: "/register",
  LOGIN: "/login",
  POSTS: "/posts",
  POST_NEW: "/posts/new",
  POST_DETAILS: "/posts/:id",
  POST_EDIT: "/posts/:id/edit",
};

export const postPath = (id: string) => `/posts/${id}`;
export const postEditPath = (id: string) => `/posts/${id}/edit`;
