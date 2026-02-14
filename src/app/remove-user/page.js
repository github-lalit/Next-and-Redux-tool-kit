"use client"

import { useDispatch, useSelector } from 'react-redux'
import { removeUser } from '../redux/slice'
import Link from 'next/link'

export default function Page(){
  const userData = useSelector((data) => data.usersData.users)
  const dispatch = useDispatch()

  return (
    <div className='w-[500] p-5'>
      <div className='w-full text-right flex justify-between'>
        <h4>User List</h4>
        <Link href={'/'} className='text-blue-600'>Go Back</Link>
      </div>
      <hr />
      {
        userData.map((item, index) => (
          <div key={index} className='w-full flex justify-between bg-blue-200 mt-2 text-l'>
            <h3 className='p-2'>{item.name}</h3>
            <button className='bg-red-400 w-[100] cursor-pointer hover:bg-red-200 hover:text-gray-700' onClick={(e) => dispatch(removeUser(item.id))}>Remove</button>
          </div>
        ))
      }
    </div>
  )
}

