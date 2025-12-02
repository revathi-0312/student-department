'use client';

import { useMutation, useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState } from "react";

interface Department {
  _id: string;
  name: string;
  hod: string;
}

export default function Departments() {
  const [name, setName] = useState("");
  const [hod, setHod] = useState("");

  const addDepartmentMutation = useMutation(api.functions.addDepartment.addDepartment);
  const departmentsQuery = useQuery(api.functions.getDepartments.getDepartments) ?? [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDepartmentMutation({ name, hod });
    setName("");
    setHod("");
    alert("Department added!");
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h1 className="text-xl font-bold mb-4">Add Department</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Department Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full border rounded p-2"
          required
        />
        <input
          type="text"
          placeholder="HOD Name"
          value={hod}
          onChange={(e) => setHod(e.target.value)}
          className="w-full border rounded p-2"
          required
        />
        <button type="submit" className="w-full bg-blue-600 text-white p-2 rounded">
          Add Department
        </button>
      </form>

      <h2 className="text-lg font-bold mt-6">Departments List</h2>
      <ul className="mt-2 space-y-2">
        {departmentsQuery.map((dept: Department) => (
          <li key={dept._id} className="border p-2 rounded">
            {dept.name} - HOD: {dept.hod}
          </li>
        ))}
      </ul>
    </div>
  );
}
