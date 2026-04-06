import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {  faTrash} from '@fortawesome/free-solid-svg-icons'
import { Link } from 'react-router-dom'

export default function TaskCard({task , setTasks , tasks}) {
  const {title , id , isDone} = task
  const [isCompleted , setIsCompleted] = useState(isDone)
  function handleDelete(){
      // const taskList = JSON.parse(localStorage.getItem("tasks"));
    const newTaskList = tasks.filter(task => task.id !== id)
    setTasks(newTaskList)
  }
  function handleToggleComplete() {
    setIsCompleted(!isCompleted);
    const updatedTasks = tasks.map(taskItem => {
      if (taskItem.id === id) {
        return { ...taskItem, isDone: !taskItem.isDone };
      }
      return taskItem;
    });
    setTasks(updatedTasks);

  }
  return (
    <>
    <div className="container m-auto flex justify-center items-center px-4 ">
      <div className=" shadow-xl w-full mb-3 p-3 border-2 rounded-2xl border-mainColor-800 sm:p-5">
        <div className='flex justify-between flex-wrap '>
          <h3 className='text-mainColor-500 text-lg sm:text-2xl font-title'>{title}</h3>
          <div className='flex space-x-2'>
              <button 
              className='btn px-2 py-1 rounded-2xl bg-mainColor-200 text-gray-900 hover:bg-mainColor-400'  >
              <Link to={`/taskDetails/${id}`}>
                <p>details</p>
              </Link>              
            </button>
            <button 
            onClick={handleToggleComplete}
            className={`btn py-1 px-2 rounded-2xl ${isCompleted ? 'bg-green-500 text-white hover:bg-green-700' : 'bg-red-400 text-gray-900 hover:bg-red-500'}`} >
              <p>{isCompleted ? 'completed' : 'uncompleted'}</p>
            </button>
            <button className='text-red-500 hover:text-red-700 '
            onClick={handleDelete}
            >
              <i className="fa-solid fa-trash"></i>
              <FontAwesomeIcon icon={faTrash} />
            </button>

          </div>
        </div>
      </div>
    </div>
    </>
  )
}
