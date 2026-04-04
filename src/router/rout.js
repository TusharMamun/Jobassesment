import { createBrowserRouter } from "react-router";
import HomePage from "../Pages/HomePage";
import Layout from "../MainLayout/Layout";

export const router=createBrowserRouter([
    {
Component: Layout,
    children: [
      { index: true,
         Component: HomePage },

    ],
    }
])