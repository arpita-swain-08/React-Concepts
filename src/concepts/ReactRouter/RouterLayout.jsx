import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import Projects from './Pages/Projects'
import Contact from './Pages/Contact'
import MainPage from './components/MainPage'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'

const RouterLayout = () => {
    const routes = createBrowserRouter([
        {
            path: "/",
            element: <MainPage/>,
            children: [
                {
                    path: "/Home",
                    element: <Home />
                },
                {
                    path: "/About",
                    element: <About />
                },
                {
                    path: "/Project",
                    element: <Projects />
                },
                {
                    path: "/Contact",
                    element: <Contact />
                },
                {
                    path: "/Login", 
                    element: <Login />
                },
                {
                    path: "/Dashboard",
                    element: <Dashboard />  
                }
            ]
        }
    ]
    )
    return <RouterProvider router={routes} />
}

export default RouterLayout
