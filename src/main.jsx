import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { RouterProvider } from 'react-router'
import router from './Router/router.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import AuthProvider from './Shared/JoinWebsite/Provider/AuthProvider.jsx'
  import { ToastContainer } from 'react-toastify';


const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>

      <QueryClientProvider client={queryClient}>
       <RouterProvider router={router}></RouterProvider>
       <ToastContainer></ToastContainer>
     </QueryClientProvider>
    </AuthProvider>
     
   
  </StrictMode>,
)
