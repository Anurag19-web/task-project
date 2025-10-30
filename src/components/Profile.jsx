// src/components/Profile.jsx
import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [editable, setEditable] = useState(false);
  const [form, setForm] = useState({ ...user });

  const handleSave = () => {
    updateProfile(form);
    setEditable(false);
  };

  return (
    <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center text-indigo-600">My Profile</h2>
      <div className="space-y-4">
        <input
          type="text"
          value={form.name}
          disabled={!editable}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={`w-full p-3 border rounded-md ${
            editable ? "bg-white" : "bg-gray-100"
          } focus:outline-none focus:ring-2 focus:ring-indigo-400`}
        />
        <input
          type="email"
          value={form.email}
          disabled
          className="w-full p-3 border rounded-md bg-gray-100 cursor-not-allowed"
        />
        <input
          type="password"
          value={form.password}
          disabled={!editable}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className={`w-full p-3 border rounded-md ${
            editable ? "bg-white" : "bg-gray-100"
          } focus:outline-none focus:ring-2 focus:ring-indigo-400`}
        />
      </div>
      <div className="flex justify-between mt-6">
        {editable ? (
          <button
            onClick={handleSave}
            className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
          >
            Save
          </button>
        ) : (
          <button
            onClick={() => setEditable(true)}
            className="bg-yellow-500 text-white px-4 py-2 rounded hover:bg-yellow-600"
          >
            Edit
          </button>
        )}
      </div>
    </div>
  );
};

export default Profile;
