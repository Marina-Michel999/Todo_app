import React, { useEffect, useState } from 'react'
import Navbar from '../../components/Navbar/Navbar'

export default function AddTask({tasks , setTasks}) {
  // const [tasks , setTasks] = useState(localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')) : [])
  const [title , setTitle] = useState('')
  const [category , setCategory] = useState('')
  const [deadline , setDeadline] = useState('')
  const [details , setDetails] = useState('')
  const [counter , setCounter] = useState(localStorage.getItem('counter') && localStorage.getItem('counter') !== 'undefined' ? JSON.parse(localStorage.getItem('counter')) : 0)
  useEffect(() => {
    localStorage.setItem('counter' , counter)
  }, [counter])
//^--------------------- handle change for all inputs------------------
  function handleChange(e , input) {
    if(input === 'title') {
      setTitle(e.target.value)
    } else if(input === 'category') {
      setCategory(e.target.value)
    } else if(input === 'deadline') {
      setDeadline(e.target.value)
    } else if(input === 'details') {
      setDetails(e.target.value)
    }
  }
//^-------------------------------- handle submit--------------------------------
function generateId() {
  console.log(counter);
  const newId = counter + 1
  setCounter(newId)
  return newId
}
  function handleSubmit(e) {
    e.preventDefault()
    console.log(title , category , deadline , details);
    setTasks([...tasks, {
      id: generateId(),
      title,
      category,
      deadline,
      details,
      isDone: false
    }])
    console.log(tasks);
  }
//^-------------------------- use effect to save tasks in local storage----------------------
  useEffect(() => {
    console.log(tasks);
    localStorage.setItem('tasks' , JSON.stringify(tasks))
  }, [tasks])
  //what is the better inside handle submit or as i use it here in use effect ?
  return (
    <>
    <main className='page'>
      <div className="container m-auto flex justify-center items-center px-4 ">
        <div className=" shadow-2xl w-full   p-7 border-4 rounded-2xl border-mainColor-800 sm:p-15">
          <div className='text-center'>
            <h2 className='text-mainColor-400 text-shadow-lg text-shadow-gray-950 font-mainTitle text-4xl pb-4 font-bold'>TaskyPop</h2>
            <p className='text-3xl pt-2 font-mainTitle text-mainColor-700'>Add New Task</p>
          </div>
          <form action="" className='space-y-3' >
            <div className='email flex flex-col gap-1'>
              <label htmlFor='email' className='text-mainColor-500'>Task title</label>
              <input 
                className='form-control' 
                id='title' 
                placeholder='Enter task title' 
                type='text'
                name='title'
                onChange={(e) => handleChange(e , 'title')}
                />              
            </div>  
            <div className='email flex flex-col gap-1'>
              <label htmlFor='email' className='text-mainColor-500'>Task category</label>
              <input 
                className='form-control' 
                id='category' 
                placeholder='Enter task category' 
                type='text'
                name='category'
                onChange={(e) => handleChange(e , 'category')}
                />            
              <label htmlFor='email' className='text-mainColor-500'>Task deadline</label>
              <input 
                className='form-control' 
                id='deadline' 
                placeholder='Enter task deadline' 
                type='date'
                name='deadline'
                onChange={(e) => handleChange(e , 'deadline')}
                />            
            </div>   
            <div className='email flex flex-col gap-1'>
              <label htmlFor='email' className='text-mainColor-500'>Task details</label>
              <textarea 
                className='form-control' 
                id='details' 
                placeholder='Enter task details' 
                type='text'
                name='details'
                onChange={(e) => handleChange(e , 'details')}
                />               
            </div>   
            <button type='submit' className='btn px-10  py-1 rounded-2xl bg-mainColor-200 text-gray-900 hover:bg-mainColor-400' onClick={handleSubmit} >
              <p>Add Task</p>
            </button>      
          </form>
        </div>

      </div>
    </main>
    </>
    
  )
}
