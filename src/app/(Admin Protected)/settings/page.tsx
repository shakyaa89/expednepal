"use client";

import { useState } from "react";
import Link from "next/link";

export default function Page() {
  const [fullName, setFullName] = useState<string>("Admin User");
  const [email, setEmail] = useState<string>("admin@expednepal.com");
  const [role, setRole] = useState<string>("admin");
  const [phone, setPhone] = useState<string>("+977-1-1234567");
  const [bio, setBio] = useState<string>("Administrator of ExpedNepal");
  const [currentPassword, setCurrentPassword] = useState<string>("");
  const [newPassword, setNewPassword] = useState<string>("");
  const [confirmPassword, setConfirmPassword] = useState<string>("");
  const [profilePicture, setProfilePicture] = useState<File | null>(null);

  return (
    <div className="p-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">User Settings</h1>
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="px-3 py-2 border border-[#d1d5db] rounded text-[#144736]"
            >
              Dashboard
            </Link>
            <button className="px-3 py-2 bg-[#144736] text-white rounded">
              Save
            </button>
          </div>
        </div>

        <div className="bg-white rounded shadow-sm p-6">
          <h2 className="text-lg font-semibold mb-4">Profile</h2>

          <div className="grid grid-cols-1 gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border p-3 rounded"
                />
              </div>

              <div className="flex flex-col items-start">
                <label className="block text-sm font-medium mb-1">
                  Profile Picture
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) =>
                    setProfilePicture(
                      (e.target as HTMLInputElement).files?.[0] ?? null
                    )
                  }
                  className="w-full"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border p-3 rounded"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full border p-3 rounded"
                >
                  <option value="admin">Admin</option>
                  <option value="editor">Editor</option>
                  <option value="user">User</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Phone</label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full border p-3 rounded"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">&nbsp;</label>
                <div className="text-sm text-gray-500">&nbsp;</div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Bio</label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full border p-3 rounded"
              />
            </div>

            <div>
              <h3 className="text-md font-semibold mb-2">Change Password</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    className="w-full border p-3 rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    className="w-full border p-3 rounded"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="w-full border p-3 rounded"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button className="px-5 py-2 bg-[#144736] text-white rounded font-medium">
                Save Profile
              </button>
              <Link
                href="/dashboard"
                className="px-5 py-2 border border-[#d1d5db] rounded font-medium text-[#144736]"
              >
                Cancel
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
