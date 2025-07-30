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
          element: <PostDetails></PostDetails>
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
          Component: CommentsPage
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
        {
          path:'adminProfile',
          Component: AdminProfile
        },
        {
          path:'manageUsers',
          Component:ManageUsers
        },
        {
          path:'addAnnoucements',
          Component: AddAnnouncement
        },
        {
          path:'reportedComments',
          Component:ReportedComments

        },
        {
          path:'allAnnouncements',
          Component: AllAnnouncement
        }
        
      ]
    }
])

export default router;