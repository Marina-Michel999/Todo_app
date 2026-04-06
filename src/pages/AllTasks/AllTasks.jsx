import { useState } from 'react'
import TaskCard from '../../components/TaskCard/TaskCard'
import Navbar from '../../components/Navbar/Navbar'

export default function AllTasks({tasks , setTasks}) {
  const [filterCaegory , setFilterCategory] = useState("all")
  return (
    <> 
    <section className='container mx-auto page'>
      <h2 className=' pb-7 font-mainTitle text-mainColor-700 text-center'>All tasks</h2>
      <div className=' grid gap-x-2 gap-y-5 grid-cols-2 md:grid-cols-3 sm:gap-x-5 p-5 px-10 justify-center flex-wrap'>
        <button className={`btn py-3  rounded-3xl bg-mainColor-200 text-gray-900 hover:bg-mainColor-400 ${filterCaegory === "all" && 'outline outline-4 outline-mainColor-900'  }`} onClick={() => setFilterCategory("all")}><p>All</p></button>
        <button className={`btn py-3  rounded-3xl bg-green-400 text-gray-900 hover:bg-green-500 ${filterCaegory === "completed" && 'outline outline-4 outline-green-900'}`} onClick={() => setFilterCategory("completed")}><p>Completed</p></button>
        <button className={`btn py-3  rounded-3xl bg-red-400 text-gray-900 hover:bg-red-500 ${filterCaegory === "uncompleted" && 'outline outline-4 outline-red-900'}`} onClick={() => setFilterCategory("uncompleted")}><p>Uncompleted</p></button>
      </div>
      {filterCaegory === "completed" ?
        tasks && tasks.filter(task => task.isDone).map(task => <TaskCard key={task.id} task={task} setTasks={setTasks} tasks={tasks}></TaskCard>)
        : filterCaegory === "uncompleted" ?
        tasks && tasks.filter(task => !task.isDone).map(task => <TaskCard key={task.id} task={task} setTasks={setTasks} tasks={tasks}></TaskCard>)
      :
      tasks && tasks?.map(task => <TaskCard key={task.id} task={task} setTasks={setTasks} tasks={tasks}></TaskCard>)

    }

    </section>
    </>
  )
}
