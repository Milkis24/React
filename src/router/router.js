import About from "../pages/About" 
import Posts from "../pages/Posts" 
import PostPageId from "../pages/PostPageId" 
import Home from "../pages/Home"   
import Login from "../pages/Login"

export const privateRoutes = [
      {path: '/about', element: <About/> }, 
      {path: '/posts/:id', element: <PostPageId/> }, 
      {path: '/home', element: <Home/>}, 
      {path: '/posts', element: <Posts/> },    
       
]        
 
export const publicRoutes = [ 
      {path: '/login', element: <Login/>} 
]   





     




