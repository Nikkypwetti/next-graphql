"use client";

import { useQuery } from "@apollo/client";
import gql from "graphql-tag";
import Link from "next/link";

export default function Users() {

  const GET_USERS = gql `
    query GetUsers {
      users {
        id
        name
        email
      }
    }

  `;
  type User = {
    id:string
    name:string
    email:string
  }

  const { loading,error, data} = useQuery(GET_USERS);
  // console.log(loading,error,data)
  if(loading) return<p>Loading...</p>;
  if (error) return<p>Error: {error.message}</p>

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-4 sm:mb-0">
          User List
        </h1>
        <Link
          href="/users/create"
          className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-full shadow-sm transition-all duration-200"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Create User
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data.users.map((user: User) => (
          <div
            key={user.id}
            className="group bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-indigo-400 transition-all duration-200"
          >
            <Link href={`/users/${user.id}`} className="block">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xl uppercase group-hover:bg-indigo-500 group-hover:text-white transition-all">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors">
                    {user.name}
                  </h2>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>

  );
}
