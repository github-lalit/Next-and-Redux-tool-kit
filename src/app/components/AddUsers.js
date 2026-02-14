"use client";

import React, { useState } from 'react'
import { addUser } from '../redux/slice';
import { useDispatch } from 'react-redux';
import Link from 'next/link';

const AddUsers = () => {
  const [name, setName] = useState("");
  // const [person, setPerson] = useState({
  //   name: '',
  //   email: '',
  //   password: '',
  //   phone: '',
  //   gender: '',
  //   address: ''
  // });
    const dispatch = useDispatch()

    const userDispatch = () => {
      dispatch(addUser(name))
    }

    // const registerDispatch = () => {
    //   dispatch(addUser(person))
    // }

  return (
    <div className='w-full'>
      {/* <div>
        <div className="bg-white shadow-lg rounded-xl w-full max-w-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">User Registration</h2>
          <form className="space-y-4">
            <div className='flex gap-5'>
              <div>
                <label className="block mb-1 font-medium">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={person.name}
                  onChange={(e) => setPerson({...person, name:e.target.value})}
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Email</label>
                <input
                  type="email"
                  placeholder="Enter email"
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={person.email}
                  onChange={(e) => setPerson({...person, email:e.target.value})}
                />
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Password</label>
              <input
                type="password"
                placeholder="Enter password"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={person.password}
                onChange={(e) => setPerson({...person, password:e.target.value})}
              />
            </div>
            <div className='flex gap-5'>
              <div>
                <label className="block mb-1 font-medium">Phone</label>
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={person.phone}
                  onChange={(e) => setPerson({...person, phone:e.target.value})}
                />
              </div>
              <div>
                <label className="block mb-1 font-medium">Gender</label>
                <select className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                  value={person.gender} 
                  onChange={(e) => setPerson({...person, gender:e.target.value})}>
                  <option>Select Gender</option>
                  <option>Male</option>
                  <option>Female</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block mb-1 font-medium">Address</label>
              <textarea
                rows="3"
                placeholder="Enter address"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={person.address}
                onChange={(e) => setPerson({...person, address:e.target.value})}
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              onClick={registerDispatch}
            >
              Register
            </button>
          </form>
        </div>
      </div> */}

      <div className="w-[400] border p-5 border-gray-400 rounded m-auto mt-5">
        <h3 className='text-2xl mb-5'>User List</h3>
        <input type='text' placeholder='Add New User' className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
          onChange={(e) => setName(e.target.value)}
        />
        <button className='w-full bg-gray-700 px-12 py-2 mt-4 rounded text-white' onClick={userDispatch}>Add User</button>
        <div className='w-full grid gap-2 mt-4'>
          <Link href="/todo-list" className='text-l bg-blue-300 text-gray-700 px-2 rounded hover:bg-blue-900 hover:text-white'>Add todo</Link>
          <Link href="/remove-user" className='text-l bg-blue-300 text-gray-700 px-2 rounded hover:bg-blue-900 hover:text-white'>Remove Users</Link>
          <Link href="/api-users" className='text-l bg-blue-300 text-gray-700 px-2 rounded hover:bg-blue-900 hover:text-white'>Api Users List</Link>
        </div>
      </div>
    </div>
  )
}

export default AddUsers