import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductDetail from "./pages/Ex1/ProductDetail";
import StudentDetail from "./pages/Ex2/StudentDetail";
import Student from "./pages/Ex3+4/Student";
import Home from "./pages/Home";
import Login from "./pages/Ex5/Login";
import Account from "./pages/Ex5/Account";
import PrivateRouter from "./pages/Ex5/PrivateRouter";
import Team from "./pages/Ex7/Team";
import TeamIndex from "./pages/Ex7/TeamIndex";
import Teams from "./pages/Ex7/Teams";
import ListProduct from "./pages/Ex10/ListProduct";
import ProductDetailEx10 from "./pages/Ex10/ProductDeatilEx10";

export default function App() {
  const routers = createBrowserRouter([
    {
      path: "/product/:id",
      element: <ProductDetail />,
    },
    {
      path: "/student/:name",
      element: <StudentDetail />,
    },
    {
      path: "/student",
      element: <Student />,
    },
    {
      path: "/",
      element: <Home />,
    },

    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/account",
      element: <PrivateRouter element={<Account></Account>}></PrivateRouter>,
    },
    {
      path: "/list-product",
      element: <ListProduct />,
    },
    {
      path: "/product-e/:id",
      element: <ProductDetailEx10 />,
    },
    {
      path: "/teams",
      element: <Teams />,
      children: [
        {
          index: true,
          element: <TeamIndex />,
        },
        {
          path: ":id",
          element: <Team />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={routers} />
    </>
  );
}
