

import { redirect } from "next/navigation";
import React from "react";
//import { useRouter } from "next/navigation";

async function handleSubmit(formData:FormData) {
    "use server"
   // e.preventDefault();
   const name=formData.get('name');
   const email=formData.get('email');

    const response = await fetch('http://localhost:3000/api/user', {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email }),
    });
   console.log("User added successfully!")
   redirect('/user')
    // if (res.ok) {
    //   alert("User added successfully!");
    //   redirect('/user')
    // //   setName("");
    // //   setEmail("");
    // //  router.push("/user"); 
    // } else {
    //   alert("Failed to add user.");
    // }
   
  };

const UserAdd = () => {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
// const router = useRouter(); 
  
  

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-center">Add User</h2>

      <form action={handleSubmit} className="space-y-4">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Name
          </label>
          <input
            type="text"
            //value={name}
            name="name"
            id="name"
            //onChange={(e) => setName(e.target.value)}
            placeholder="Enter name"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
            required
          />
        </div>

        {/* Email */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Email
          </label>
          <input
            type="email"
            name="email"
            id="email"
           // value={email}
            //onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
            required
          />
        </div>

        {/* Submit */}
        <div>
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition"
          >
            Add User
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserAdd;
