"use client"

import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeUser } from '../redux/slice'

const DisplayUsers = () => {
  const userData = useSelector((data)=>data.usersData.users)
  const dispatch = useDispatch();
  return (
    <div className='w-full'>
      {
        userData.map((item, index) => (
          <div className='flex text-sm justify-between mb-2' key={index}>
            <h5 className='w-full p-2 bg-amber-100'>{item.name} </h5>
            <button className='bg-red-400 w-[100] cursor-pointer hover:bg-red-200 hover:text-gray-700' onClick={(e) => dispatch(removeUser(item.id))}>Remove</button>
          </div>
        ))
      }
    </div>
  )
}

export default DisplayUsers