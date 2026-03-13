"use client";

import { useEffect, useState } from "react";

export default function StudentsPage() {

  const [students, setStudents] = useState([]);
  const [branch, setBranch] = useState("");

  const fetchStudents = async (selectedBranch="") => {

    let url = "http://localhost:8000/api/students";

    if (selectedBranch) {
      url += `?branch=${selectedBranch}`;
    }

    const res = await fetch(url);
    const data = await res.json();

    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const deleteStudent = async (id) => {

    await fetch(`http://localhost:8000/api/students/${id}`, {
      method: "DELETE"
    });

    fetchStudents(branch);
  };

  return (
    <div className="p-10">

      <h1 className="text-2xl font-bold mb-5">
        Students
      </h1>

      {/* FILTER */}
      <div className="mb-5">

        <select
          className="border p-2 rounded"
          onChange={(e)=>{
            setBranch(e.target.value)
            fetchStudents(e.target.value)
          }}
        >
          <option value="">All Branches</option>
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
        </select>

      </div>

      {/* TABLE */}

      <table className="w-full border">

        <thead className="bg-gray-200 text-black">
          <tr>
            <th className="border p-2">ID</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Branch</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>

          {students.map((s)=>(
            <tr key={s.id}>

              <td className="border p-2">{s.id}</td>
              <td className="border p-2">{s.name}</td>
              <td className="border p-2">{s.branch}</td>
              <td className="border p-2">{s.email}</td>

              <td className="border p-2">

                <button
                  onClick={()=>deleteStudent(s.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}