import Link from "next/link";
import React from "react";

interface UserProps {
  id: string;
  name: string;
  email: string;
}

const UserPage = async () => {
  const data = await fetch("http://localhost:3000/api/user", {
    cache: "no-store", // ✅ ensures fresh data on every request
  });
  const userData = await data.json();

  return (
    <div className="p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-4">Users</h2>

       <div className="flex justify-end mb-4 mr-24">
        <Link
          href={`/user/add`}
          className="inline-block px-4 py-2 rounded-md bg-green-600 text-white text-sm sm:text-base hover:bg-green-700 transition"
        >
          Add User
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200 bg-white rounded-lg shadow-md text-sm sm:text-base">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gray-700">
                S.No
              </th>
              <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gray-700">
                Name
              </th>
              <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gray-700">
                Email
              </th>
              <th className="px-2 sm:px-4 py-2 sm:py-3 text-left font-semibold text-gray-700">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {userData.map((user: UserProps, index: number) => (
              <tr
                key={user.id}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <td className="px-2 sm:px-4 py-2 sm:py-3">{index + 1}</td>
                <td className="px-2 sm:px-4 py-2 sm:py-3">{user.name}</td>
                <td className="px-2 sm:px-4 py-2 sm:py-3">{user.email}</td>
                <td className="px-2 sm:px-4 py-2 sm:py-3">
                  <div className="flex flex-col sm:flex-row gap-2">
                    <Link
                      href={`/user/edit/${user.id}`}
                      className="px-3 py-1 rounded-md bg-blue-600 text-white text-center hover:bg-blue-700 transition"
                    >
                      Edit
                    </Link>
                    <Link
                      href={`/user/delete/${user.id}`}
                      className="px-3 py-1 rounded-md bg-red-600 text-white text-center hover:bg-red-700 transition"
                    >
                      Delete
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserPage;
