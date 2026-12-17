import React from 'react'
import { createBrowserRouter,RouterProvider } from 'react-router-dom';
import Development from './Development';
import Business from './Business';
import Finance from './Finance';
import Office_Productivity from './Office_Productivity';
import ITSoftware from './ITSoftware';
import Personal_Development from './Personal_Development';
import Design from './Design';
import Markrting from './Markrting';
import Health_Fitness from './Health_Fitness';
import Music from './Music';
import Navbar from './Navbar'
const router=createBrowserRouter([
    {
    path:"/",
    element:<Navbar/>
  },
  {path:"/Development",
    element:<div><Navbar/><Development/></div>
  },
  {
    path:"/Business",
    element:<div><Navbar/><Business/></div> 
  },
  {
    path:"/Finance",
    element: <div><Navbar/><Finance/></div>
  },
  {
    path:"/Office",
    element:<div><Navbar/><Office_Productivity/></div>
  },
  {
    path:"/IT",
    element:<div><Navbar/><ITSoftware/></div>
  },
  {
    path:"/Pers_Dv",
    element:<div><Navbar/>  <Personal_Development/></div>
  },
  {path:"/Design",
   element:<div><Navbar/> <Design/></div>
  },
  {
    path:"/Marketing",
    element:<div><Navbar/><Markrting/></div>
  },
  {
    path:"/He_fit",
    element:<div><Navbar/><Health_Fitness/></div>
  },
  {
    path:"/Music",
    element:<div><Navbar/><Music/></div>
  }
])

export default function Header() {
  return (
    <div>
      <RouterProvider router={router}>
        
        </RouterProvider>      
    </div>
  )
}
