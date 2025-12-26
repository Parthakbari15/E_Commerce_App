import React, { useState } from "react";

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);

  const [user, setUser] = useState({
    name: "Parth Akbari",
    email: "parth@example.com",
    phone: "+91 98765 43210",
    address: "Ahmedabad, Gujarat, India",
  });

  const handleChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen  p-10">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <div className="flex items-center gap-6 border-b pb-6">
          <img
            src="https://ui-avatars.com/api/?name=Parth+Akbari&background=000&color=fff"
            alt="profile"
            className="w-24 h-24 rounded-full object-cover"
          />

          <div className="flex-1">
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-gray-500">{user.email}</p>
          </div>

          <button
            onClick={() => setIsEditing(!isEditing)}
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            {isEditing ? "Cancel" : "Edit Profile"}
          </button>
        </div>

        {/* Profile Form */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div>
            <label className="text-sm text-gray-600">Full Name</label>
            <input
              name="name"
              value={user.name}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full mt-1 p-3 border rounded-lg disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Email</label>
            <input
              value={user.email}
              disabled
              className="w-full mt-1 p-3 border rounded-lg bg-gray-100"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Phone</label>
            <input
              name="phone"
              value={user.phone}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full mt-1 p-3 border rounded-lg disabled:bg-gray-100"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">Address</label>
            <input
              name="address"
              value={user.address}
              onChange={handleChange}
              disabled={!isEditing}
              className="w-full mt-1 p-3 border rounded-lg disabled:bg-gray-100"
            />
          </div>
        </div>

        {/* Save Button */}
        {isEditing && (
          <button
            className="mt-6 w-full bg-black text-white py-3 rounded-xl hover:bg-gray-800"
            onClick={() => setIsEditing(false)}
          >
            Save Changes
          </button>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
          <div className="bg-gray-50 p-4 rounded-xl text-center hover:shadow cursor-pointer">
            <p className="text-xl font-bold">12</p>
            <p className="text-sm text-gray-500">Orders</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl text-center hover:shadow cursor-pointer">
            <p className="text-xl font-bold">3</p>
            <p className="text-sm text-gray-500">Wishlist</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl text-center hover:shadow cursor-pointer">
            <p className="text-xl font-bold">2</p>
            <p className="text-sm text-gray-500">Addresses</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-xl text-center hover:shadow cursor-pointer">
            <p className="text-xl font-bold">₹ 18,450</p>
            <p className="text-sm text-gray-500">Total Spent</p>
          </div>
        </div>

        {/* Logout */}
        <button className="mt-10 w-full border border-red-500 text-red-500 py-3 rounded-xl hover:bg-red-50">
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
