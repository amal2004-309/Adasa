import { createBrowserRouter, createHashRouter, RouterProvider } from "react-router"
import Home from "./Pages/Home/Home"
import About from "./Pages/About/About"
import Blogs from "./Pages/Blogs/Blogs"
import NotFound from "./Pages/NotFound/NotFound"
import Layout from "./Pages/Layout"
import BlogsDetails from './Pages/BlogsDetails/BlogsDetails';


function App() {

  

  const myRouter = createHashRouter([
    {path:'', element:<Layout/>, children:[
      {index:true, element:<Home/>},
      {path:'home', element:<Home/>},
      {path:'about', element:<About/>},
      {path:'blogs', element:<Blogs/>},
      {path:'blogs/:id', element:<BlogsDetails/>},
      {path:'*', element:<NotFound/>}
    ]},
    
  ])

  return (
    <>

      <RouterProvider router={myRouter}/>
    </>
  )
}

export default App
