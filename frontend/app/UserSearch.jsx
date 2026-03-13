"use client";

import { useState } from "react";

export default function UserSearch() {

  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

const handleSearch = async (value) => {
  setQuery(value);

  if (value.length === 0) {
    setUsers([]);
    return;
  }
 
    const res = await fetch(
      `http://localhost:8000/api/users/search?q=${value}`
    );
    const data = await res.json();
    setUsers(data);

  
};

  return (
    <div className="w-full max-w-md mx-auto mt-20">

      <input
        type="text"
         value={query}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full border p-3 rounded-lg"
      />

      {users.length > 0 && (
        <div className="border rounded-lg mt-2 bg-white shadow">

          {users.map((user) => (
            <div
              key={user.username}
              className="p-3 hover:bg-gray-100 cursor-pointer"
            >

              <div className="text-md text-gray-500">
                {user.first_name} {user.last_name}
              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}