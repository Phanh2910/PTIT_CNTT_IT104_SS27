import { createBrowserRouter } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Contact from '../pages/Contact'
import ProductList from '../pages/ProductList'
import Productdetails from '../pages/Productdetails'
import TaskList from '../pages/TaskList'
import TaskDetail from '../pages/TaskDetail'
import ProductList04 from '../pages/ProductList04'
import BlogLayout from '../pages/Ex05/BlogLayout'
import Post from '../pages/Ex05/Post'
import PostDetail from '../pages/Ex05/PostDetail'
import Detail from '../pages/Detail'
import Product from '../pages/Product'
import Header from '../pages/Header'

export const router = createBrowserRouter([
    {
        path: '/',
        element: <Home />,
        children: [
            {
                path: 'about',
                element: <About />,
            },
            {
                path: 'contact',
                element: <Contact />,
            },
        ],
    },
    {
        path: '/product',
        element: <ProductList />,
    },
    {
        path: '/product/:id',
        element: <Productdetails />,
    },
    {
        path: '/task',
        element: <TaskList />,
    },
    {
        path: '/task/:id',
        element: <TaskDetail />,
    }
    ,
    {
        path: '/product04',
        element: <ProductList04 />,
    },
    {
        path: '/blog',
        element: <BlogLayout />,
        children: [
            {
                path: 'posts',
                element: <Post />,
            },
        ],
    },
    {
        path: '/blog/post/:id',
        element: <PostDetail />,
    },
    {
        path: '/header',
        element: <Header />,
        children: [
            {
                path: 'detail',
                element: <Detail />,
            },
            {
                path: 'product',
                element: <Product />,
            },
            {
                path: 'home',
                element: <Home />,
            },
        ]
    },
    
    


])
