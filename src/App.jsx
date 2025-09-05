import { createBrowserRouter, RouterProvider } from "react-router";
import Login from "./Pages/login";
import Root from "./Components/root";
import Home from "./Pages/Home";
import Success from "./Pages/Success";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
function App() { 
  const routes = createBrowserRouter([
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/",
      element: <Root />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {},
      ],
    },{
      path: "/success",
      element: <Success/>,
    }
  ]);
  return (<>
      <ToastContainer autoClose={2000} />
      <RouterProvider router={routes} />
    </>
  );
}
export default App;
