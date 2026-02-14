"use client"

import { useDispatch, useSelector } from "react-redux"
import { fetchApiUsers } from "../redux/slice"
import { useEffect } from "react";
import Link from "next/link";

export default function Page() {

  const dispatch = useDispatch();
  const apiUsersData = useSelector(data => data.usersData.userApiData)
  // console.log(apiUsersData);

  useEffect(() => {
    dispatch(fetchApiUsers())
  }, [dispatch])

  return (
    <>
      {/* <div className="p-5">
        <button type="button" className="bg-amber-900 text-white px-5 py-2 rounded"
          onClick={() => dispatch(fetchApiUsers())}>
            Load User
        </button>
      </div> */}
      {
        apiUsersData.length && 
        <div className="container mt-5 p-5">
          <h1 className="text-2xl font-semibold flex justify-between items-baseline">User List <Link href={'/'} className="text-sm text-blue-600">Go Back</Link></h1>
          <div className="w-full">
            <table className="w-full table-auto border-collapse border border-slate-400">
              <thead>
                <tr className="text-sm text-left bg-amber-100">
                  <th className="border border-slate-300 p-2">Name</th>
                  <th className="border border-slate-300 p-2">Email</th>
                  <th className="border border-slate-300 p-2">Phone</th>
                  <th className="border border-slate-300 p-2">Website</th>
                  <th className="border border-slate-300 p-2">User Name</th>
                </tr>
              </thead>
              <tbody>
                {
                  apiUsersData.map((user, index) => (
                    <tr className="text-sm" key={index}>
                      <td className="border border-slate-300 p-2">{user.name}</td>
                      <td className="border border-slate-300 p-2">{user.email}</td>
                      <td className="border border-slate-300 p-2">{user.phone}</td>
                      <td className="border border-slate-300 p-2">{user.website}</td>
                      <td className="border border-slate-300 p-2">{user.username}</td>
                    </tr>
                  ))
                }
              </tbody>
            </table>
          </div>
        </div>
      }
      
      
    </>
  )
}