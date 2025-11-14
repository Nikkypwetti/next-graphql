"use client";

import { useState } from "react";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import { gql } from "@apollo/client";
import { client } from "@/lib/apollo-client";

const CREATE_USER = gql`
  mutation CreateUser($name: String!, $email: String!) {
    createUser(name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

export default function CreateUser() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "" });

  const [createUser, { loading, error }] = useMutation(CREATE_USER, {
    onCompleted: (data) => {
      console.log("User Created!", data);
      alert("User Created Successfully!");
      //to refresh user page after new user creted when push back
      client.resetStore();
      // Redirect to users list after creation
      router.push("/users"); 
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await createUser({ variables: { ...form } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-md border border-gray-100 p-8">
        <h1 className="text-2xl font-semibold text-gray-800 text-center mb-6">
          Create New User
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Name
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter user name"
              required
              className="w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring focus:ring-indigo-100 p-2.5 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Enter user email"
              required
              className="w-full rounded-lg border-gray-300 focus:border-indigo-500 focus:ring focus:ring-indigo-100 p-2.5 text-gray-700"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-lg transition-all duration-200"
          >
            {loading ? "Creating..." : "Create User"}
          </button>

          {error && (
            <p className="text-red-500 text-sm text-center mt-2">
              {error.message}
            </p>
          )}
        </form>

        <div className="mt-6 text-center">
          <button
            onClick={() => router.push("/users")}
            className="text-indigo-600 hover:text-indigo-700 font-medium text-sm"
          >
            ← Back to Users
          </button>
        </div>
      </div>
    </div>
  );
}
