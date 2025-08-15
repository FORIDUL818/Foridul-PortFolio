import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./Home";
import Portfolio from "./Portfolio";


export default function App() {
  let router = createBrowserRouter([
    {
      path: "/",
      element: <Home/>,
    },
    {
      path: "/portfolio",
      element: <Portfolio />,
    },
  ]);
  return (
    <div>
      <RouterProvider
       router={router}/>
    </div>
  )
}
