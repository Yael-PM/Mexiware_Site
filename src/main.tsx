import React from 'react'
import ReactDOM from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import HomePage from './pages/HomePage'
import Services from './pages/ServicesPage'
import Departaments from './pages/DepartamentsPage'
import Contact from './pages/ContactPage'
import './index.css' // Asegúrate de tener las directivas de Tailwind aquí

const router = createBrowserRouter([
  {
    path: '/',
    element: <HomePage />,
  },
  { path: '/branding', element: <LandingPage /> },
  { path: '/software', element: <LandingPage /> },
  { path: '/marketing', element: <LandingPage /> },
  {
    path: '/servicios',
    element: <Services />,
  },
  {
    path: '/departamentos',
    element: <Departaments />,
  },
  {
    path: '/contacto',
    element: <Contact />,
  },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
)
