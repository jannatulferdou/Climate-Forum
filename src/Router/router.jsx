import React from 'react';

import {
  createBrowserRouter} from "react-router";
import Root from '../Root/Root';
import ErrorPage from '../Shared/ErrorPage/ErrorPage';
import HomeLayOuts from '../Layouts/HomeLayOuts';
import Login from '../Shared/JoinWebsite/Login/Login';
import Register from '../Shared/JoinWebsite/Register/Register';
import AuthLayouts from '../Layouts/AuthLayouts';
import PostDetails from '../Pages/Posts/PostDetails';
import Membership from '../Pages/Membership/Membership';

import DashboardLayouts from '../Layouts/DashboardLayouts';
import DashboardHome from '../Pages/Dashboard/DashboardHome';
import PaymentSuccess from '../Pages/Membership/PaymentSuccess';
import MyProfile from '../Pages/Dashboard/MyProfile/MyProfile';
import AddPost from '../Pages/AddPost/AddPost';
import CommentsPage from '../Pages/Posts/CommentsPage';
import MyPosts from '../Pages/MyPosts/MyPosts';
import AdminProfile from '../Pages/Dashboard/AdminProfile/AdminProfile';
import ManageUsers from '../Pages/ManageUsers/ManageUsers';
import AddAnnouncement from '../Pages/Announcements/AddAnnouncement';
import EditPost from '../Pages/AddPost/EditPosts';
import ReportedComments from '../Pages/Dashboard/ReportedComments/ReportedComments';
import AboutUs from '../Pages/AboutUs';
import FAQ from '../Pages/Faq';
import Support from '../Pages/Support';
import PrivateRoute from '../Shared/JoinWebsite/Provider/PrivateRoute'
import AllAnnouncement from '../Pages/Announcements/AllAnnouncemet';
import AdminRoute from '../Pages/Route/Admin';
import ForbiddenPage from '../Shared/Forbidden/ForbiddenPage';





  const router = createBrowserRouter([
    {
        path: "/",
      errorElement:<ErrorPage></ErrorPage>,   
    Component:Root,
    children:[
        {
            index: true,
            path:'/',
            Component: HomeLayOuts
        },
        {
          path:'/post/:id',
          element: <PrivateRoute><PostDetails></PostDetails></PrivateRoute>
        },
        {
          path: '/membership',
          Component: Membership
        },
        {
          path:'/payment-success',
          Component: PaymentSuccess
        },
        {
          path:'/comments/:id',
          element: <PrivateRoute><CommentsPage></CommentsPage></PrivateRoute>
        },
        {
          path:'/aboutUs',
          Component: AboutUs
        },
        {
          path:'/faq',
          Component:FAQ
        },
        {
          path:'/support',
          Component:Support
        }
    ]
    },
    {
        path:'/auth',
        element: <AuthLayouts></AuthLayouts>,
        children:[
            {
                path:'/auth/login',
                Component:Login
            },
            {
                path:'/auth/register',
                Component:Register
            },
            
        ]


    },
    {
      path:'/dashboard',
      element: <PrivateRoute><DashboardLayouts></DashboardLayouts></PrivateRoute>,
      children:[
        {
          index: true,
          Component:DashboardHome
        },
        {
          path:'myProfile',
          Component: MyProfile
        },
        {
          path:'addPost',
          Component: AddPost

        },
        {
          path:'editPost/:id',
          Component:EditPost

        },
        {
          path:'myPosts',
          Component:MyPosts
        },
        // Admin Routes
      {
        path: 'adminProfile',
        element: <AdminRoute><AdminProfile /></AdminRoute>
      },
      {
        path: 'manageUsers',
        element: <AdminRoute><ManageUsers /></AdminRoute>
      },
      {
        path: 'addAnnoucements',
        element: <AdminRoute><AddAnnouncement /></AdminRoute>
      },
      {
        path: 'reportedComments',
        element: <AdminRoute><ReportedComments /></AdminRoute>
      },

      
      {
        path: 'allAnnouncements',
        element: <AdminRoute><AllAnnouncement /></AdminRoute>
      },
      {
      path: '/forbidden',
      Component: ForbiddenPage,
      }
        
      ]
    }
])

export default router;