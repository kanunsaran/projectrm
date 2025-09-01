import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Index from './index.jsx'
import {Dash,Dash2} from './dashbord.jsx'
import bam from './bam1'
const router = createBrowserRouter([
  {
    path: "/",
    element: <div>Hello World</div>,
  },

  {
    path: "/Index",
    element: ( <>
     <Index/>
     <Index/>
    </>
     

    ) 
  },
  {
    path: "/bammm2",
    element: ( <>
     <bam/>
     
    </>
     

    ) 
  },
]);

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  //   <Index/>
  //   <Dash/>
  //   <Dash2/>
  // </StrictMode>,
  <RouterProvider router={router} />,
)
