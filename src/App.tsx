import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { RouterProvider  , createBrowserRouter , Navigate} from 'react-router-dom'
import React from 'react'
import Dashboard from '../Components/Pages/Dashboard/Dashboard'
import Configuration from '../Components/Pages/Configuration/Configuration'
import dashboardRoutes from '../Components/Pages/Dashboard/dashboard.router'
import configurationRoutes from '../Components/Pages/Configuration/configuration.router'
import 'bootstrap/dist/css/bootstrap.min.css';



function App() {

  const routes = createBrowserRouter([
    {
      path: '/',
      element: <Navigate to="/dashboard" replace />
    },
    dashboardRoutes,
    configurationRoutes
  ])

  return (
    <>
      <RouterProvider router = {routes} />
    </>
  )
}

export default App
