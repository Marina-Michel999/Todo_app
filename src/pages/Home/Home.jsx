import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import AddTask from '../AddTask/AddTask'
import AllTasks from '../AllTasks/AllTasks'
import Profile from '../Profile/Profile'

export default function Home({tasks , setTasks}) {
  return (
    <>
        <AddTask tasks={tasks} setTasks={setTasks}></AddTask>
        <AllTasks tasks={tasks} setTasks={setTasks}></AllTasks>
    </>
  )
}
