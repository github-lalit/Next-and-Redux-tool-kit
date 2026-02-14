"use client"

import Link from "next/link";
import { addTodos } from "../redux/todoSlice";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Page() {
  const [todos, setTodos] = useState("");
  const todosData = useSelector((data) => data.todosData.todos)
  console.log(todosData);

  const dispatch = useDispatch()

  return (
    <>
      <div className="w-[500] p-5">
        <h3 className="flex justify-between mb-5 text-2xl pb-3 border-b border-b-gray-400">Add Todo <Link href={"/"} className="text-sm text-blue-600">Go Back</Link></h3>
        <div>
          <input type="text" placeholder="Add new todo" className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none" 
            onChange={(e) => setTodos(e.target.value)}
          />
          <button className='w-full bg-gray-700 px-12 py-2 mt-4 rounded text-white'
            onClick={() => dispatch(addTodos(todos))}>
            Add Todo
          </button>
        </div>

        <div className="w-full mt-5">
          <h3 className="text-2xl font-semibold">Todo List</h3>
          <div className="w-full mt-4">
            {
              todosData.length && todosData.map((todo, index) => (
                <div key={index} className="w-full bg-amber-100 p-2 text-md mb-2">
                  {todo.name}
                </div>
              ))
            }
          </div>
        </div>
      </div>

      
    </>
  )
}