import { createBrowserRouter } from "react-router";
import MainLayout from "../Layouts/MainLayout";
import Home from "../Pages/Home";
import AllGroups from "../Pages/AllGroups";
import CreateGroup from "../Pages/CreateGroup";
import PrivateRoute from "./PrivateRoute";
import MyGroups from "../Pages/MyGroups";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import GroupDetails from "../Pages/GroupDetails";
import UpdateGroup from "../Pages/UpdateGroup";
import NotFound from "../Pages/NotFound";
import ErrorRoute from "../Pages/ErrorRoute";
import Terms from "../Pages/Terms";
import Privacy from "../Pages/Privacy";


const router = createBrowserRouter([
  
  {
    path: "/",
    element: <MainLayout></MainLayout>,
    children: [
      {
        index: true,
        loader : () => fetch('https://assignment-no-ten-server.vercel.app/create'),
        element: <Home />,
      },
      {
        path: "all-groups",
          loader : () => fetch('https://assignment-no-ten-server.vercel.app/create'),
        element: <AllGroups />,
      },
       {
  path: "group/:id",
  loader : ({ params }) => fetch(`https://assignment-no-ten-server.vercel.app/create/${params.id}`),
  element: (
    <PrivateRoute>
      <GroupDetails />
    </PrivateRoute>
  ),
},
      
      {
        path: "create-group",
        element: (
            <PrivateRoute>
            <CreateGroup/>
            </PrivateRoute>
        ),
      },
    
      {
        path: "my-groups",
        loader : () => fetch('https://assignment-no-ten-server.vercel.app/create'),
        element: (
        <PrivateRoute>
 <MyGroups></MyGroups>
         
        </PrivateRoute>
          
        ),
      },
       {
  path: "update-group/:id",
  element: (
    <PrivateRoute>
      <UpdateGroup />
    </PrivateRoute>
  ),
  loader: ({ params }) => fetch(`https://assignment-no-ten-server.vercel.app/create/${params.id}`)
},
      {
        path: "login",
        
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
    path: "*",
    element:<ErrorRoute></ErrorRoute>,
  },
      {
    path:"notfound",
   element: <NotFound></NotFound> ,
  },
  {
        path: "terms",
        element: <Terms />,
      },
      {
        path: "privacy",
        element: <Privacy />,
      },
     
    ],
  },
  
  
]);
export default router;