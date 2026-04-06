import React from 'react'
import { useParams } from 'react-router-dom'

export default function TaskDetails({tasks }) {
    const {id} = useParams()
    console.log(id)
    console.log(tasks)
    const taskDtailes = tasks.find((task)=>task.id == id)
    console.log(taskDtailes)
  return (
    <>
      <section className='page'>
        <div className='container mx-auto'>
                <div className="container m-auto flex justify-center items-center px-4 ">
                  <div className=" shadow-xl w-full mb-3 p-3 border-2 rounded-2xl border-mainColor-800 sm:p-5">
                    <h2 className='text-mainColor-400 text-center font-mainTitle pb-4 font-bold'>Task details</h2>
                    <div className='flex flex-col gap-3 '>
                      <div className='flex items-center gap-2'>
                        <h3 className='text-mainColor-500  font-title'>Title : </h3>
                        <span>{taskDtailes.title}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <h3 className='text-mainColor-500  font-title'>Category : </h3>
                        <span>{taskDtailes.category}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <h3 className='text-mainColor-500  font-title'>Deadline : </h3>
                        <span>{taskDtailes.deadline}</span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <h3 className='text-mainColor-500  font-title'>Is done : </h3>
                        <span className={taskDtailes.isDone ? 'text-green-500' : 'text-red-500'}>
                          {taskDtailes.isDone ? 'Completed' : 'Not completed'}
                        </span>
                      </div>
                      <div className='flex items-center gap-2'>
                        <h3 className='text-mainColor-500  font-title'>Details: </h3>
                        <span>{taskDtailes.details}</span>
                      </div>
                    </div>
                  </div>
                </div>
        </div>
      </section>
    </>
  )
}
