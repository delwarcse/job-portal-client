import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import Home from "../pages/Home/Home";
import Register from "../pages/Register/Register";
// import App from './App.jsx'
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    errorElement:<h2 className="text-red-400 text-center text-4xl font-bold mt-50">
        404  <br /> ERROR <br /> Route Not Found</h2>,
    children:[
        {
            path:'/',
            element:<Home></Home>,
        },
        {
            path:'/register',
            element:<Register></Register>,
        },
    ]
  },
]);
export default router;