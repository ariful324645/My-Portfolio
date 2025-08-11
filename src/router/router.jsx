import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import Home from "../components/Home";
import ErrorPage from "../components/ErrorPage";
import Projects from "../components/Projects";
import ProjectDetails from "../components/ProjectDetails";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        //         path: "/",
        Component: Home,
      },
      {
        path: "/projects",
        Component: Projects,
      },
      {
        path: "/projects/:id",
        Component: ProjectDetails,
      },
    ],
  },
]);
