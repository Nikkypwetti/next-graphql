'use client'
import { client } from '@/lib/apollo-client';
import { useMutation, useQuery } from '@apollo/client';
import gql from 'graphql-tag'
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation'
import React, { useState } from 'react'


const GET_USER = gql `
   query GetUser ($id: ID!) {
      user (id: $id) {
        id 
        name
        email
      }   
   }
`;

const DELETE_USER = gql `
   mutation DeleteUser ($id: ID!) {
      deleteUser (id: $id) {
        id 
        name
        email
      }   
   }
`;


const SingleUser = () => {
  const  { id }  = useParams();
  const navigate = useRouter();

  const [showModal, setShowModal] = useState(false);

  const {loading, error, data} = useQuery(GET_USER ,{
        variables: { id }
  });

  const [deleteUser] = useMutation(DELETE_USER, {
    variables: { id },
    onCompleted: () => {
      console.log("User Deleted!");
      alert("User Deleted Successfully!");
      navigate.push("/users");
      client.resetStore();
    },
  });

  function handleDelete() {
    deleteUser();
    setShowModal(false);
  }

  
  if(loading) return <p>Loading...</p>;
  if(error) return<p>Error: {error.message}</p>;

  const user = data.user;

return (
  <div className="min-h-screen bg-gray-50 p-6">
    <div className="max-w-xl mx-auto">

      {/* Back Button */}
      <div className="mb-6">
        <Link
          href="/users"
          className="inline-flex items-center gap-2 text-gray-700 hover:text-indigo-600 font-medium"
        >
          <span className="text-lg">←</span> Back to Users
        </Link>
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100">
        <div className="flex flex-col items-center text-center">

          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-indigo-100 flex items-center justify-center text-3xl font-bold text-indigo-600 mb-4">
            {user.name.charAt(0)}
          </div>

          {/* User Info */}
          <h1 className="text-2xl font-semibold text-gray-900">{user.name}</h1>
          <p className="text-gray-500 text-sm">{user.email}</p>

          <div className="w-full border-t border-gray-200 my-6"></div>

          {/* User Details */}
          <div className="space-y-3 w-full text-left">
            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">User ID:</span>
              <span className="text-gray-700">{user.id}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500 font-medium">Email:</span>
              <span className="text-gray-700">{user.email}</span>
            </div>
          </div>

          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 w-full">

            {/* Message Button */}
            <button
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-3 rounded-xl transition-all"
            >
              Message {user.name.split(" ")[0]}
            </button>

            {/* Update User */}
            <Link
              href={`/users/update/${user.id}`}
              className="flex-1 text-center bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium px-6 py-3 rounded-xl transition-all border border-gray-300"
            >
              Update User
            </Link>
          </div>

          {/* Delete Button (opens modal) */}
          <button
            onClick={() => setShowModal(true)}
            className="mt-6 bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-3 rounded-xl w-full transition-all"
          >
            Delete User
          </button>
        </div>
      </div>
    </div>

    {/* ✨ Confirmation Modal */}
    {showModal && (
      <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 backdrop-blur-sm z-50">
        <div className="bg-white w-full max-w-sm p-6 rounded-xl shadow-xl text-center">
          <h2 className="text-lg font-semibold text-gray-800 mb-3">
            Confirm Delete
          </h2>
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete <b>{user.name}</b>?
          </p>

          {/* Buttons */}
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={() => setShowModal(false)}
              className="px-6 py-2 rounded-lg border border-gray-300 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              onClick={handleDelete}
              className="px-6 py-2 rounded-lg bg-red-500 text-white hover:bg-red-600 transition"
            >
              Yes, Delete
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);

}

export default SingleUser;
