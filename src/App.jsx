import { Children, useState } from 'react'
import './App.css'
import TaskCard from './components/TaskCard/TaskCard'
import AddTask from './pages/AddTask/AddTask'
import AllTasks from './pages/AllTasks/AllTasks'
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from 'react-router-dom'
import Home from './pages/Home/Home'
import Navbar from './components/Navbar/Navbar'
import Layout from './components/Layout/Layout'
import TaskDetails from './pages/TaskDetails/TaskDetails'
import Profile from './pages/Profile/Profile'

function App() {
  const [tasks , setTasks] = useState(localStorage.getItem('tasks') && localStorage.getItem('tasks') !== 'undefined' ? JSON.parse(localStorage.getItem('tasks')) : [])
  let routes = createBrowserRouter([
    {
      path:"" , 
      element:<Layout/> ,
      children:[
      {
        path: '/',
        element: <Home tasks={tasks} setTasks={setTasks} />
      },
      {
        path: '/allTasks',
        element: <AllTasks tasks={tasks} setTasks={setTasks} />
      },
      {
        path: '/addTask',
        element: <AddTask tasks={tasks} setTasks={setTasks} />
      },
      {
        path: '/taskDetails/:id',
        element: <TaskDetails tasks={tasks} setTasks={setTasks}  />
      },
      {
        path: '/profile',
        element: <Profile/>
      }
      ]
    }
])


  return (
    <>
    
    {/* <Navbar></Navbar> */}
      {/* <Navbar></Navbar>
      <AddTask tasks={tasks} setTasks={setTasks}></AddTask>
      <AllTasks tasks={tasks} setTasks={setTasks}></AllTasks> */}
      <RouterProvider router={routes}></RouterProvider>
      {/* <BrowserRouter router={routes}>
      ,
        <Routes>
          <Route path='/' element={<Home></Home>}></Route>
          <Route path='/allTasks' element={<AllTasks tasks={tasks} setTasks={setTasks}></AllTasks>}></Route>
          <Route path='/addTask' element={<AddTask tasks={tasks} setTasks={setTasks}></AddTask>}></Route>
        </Routes>
      </BrowserRouter> */}
    </>
  )
}

export default App
