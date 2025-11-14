"use client";

import { gql, useQuery, useMutation } from "@apollo/client";
import { useParams, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

// Query to get user by ID
const GET_USER = gql`
  query GetUser($id: ID!) {
    user(id: $id) {
      id
      name
      email
    }
  }
`;

// Mutation to update user
const UPDATE_USER = gql`
  mutation UpdateUser($id: ID!, $name: String!, $email: String!) {
    updateUser(id: $id, name: $name, email: $email) {
      id
      name
      email
    }
  }
`;

export default function UpdateUser() {
  const { id } = useParams();
  const router = useRouter();

  const { data, loading, error } = useQuery(GET_USER, { variables: { id } });
  const [updateUser, { loading: updating }] = useMutation(UPDATE_USER);

  const [formData, setFormData] = useState({ name: "", email: "" });

  useEffect(() => {
    if (data?.user) {
      setFormData({ name: data.user.name, email: data.user.email });
    }
  }, [data]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateUser({ variables: { id, ...formData } });
      alert("User updated successfully!");
      router.push(`/users/${id}`);
    } catch (err) {
      console.error(err);
      alert("Failed to update user");
    }
  };

  if (loading) return <p className="text-center mt-10">Loading user...</p>;
  if (error) return <p className="text-center text-red-500">Error: {error.message}</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
        <h1 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
          Update User
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name */}
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              placeholder="Enter full name"
              required
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-gray-700 text-sm font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
              placeholder="Enter email address"
              required
            />
          </div>

           {/* Submit Button */}
          <button
            type="submit"
            disabled={updating}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 rounded-lg transition-all"
          >
            {updating ? "Updating..." : "Update User"}
          </button>

          {/* Cancel */}
          <button
            type="button"
            onClick={() => router.push(`/users/${id}`)}
            className="w-full mt-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium py-2 rounded-lg transition-all"
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
}
