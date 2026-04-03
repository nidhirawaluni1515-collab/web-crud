"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { Employee } from "../lib/api";
import { getEmployees, deleteEmployee } from "../lib/api";

export default function HomePage() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  useEffect(() => {
    getEmployees()
      .then(setEmployees)
      .catch(() => setError("Could not load employees. Check your API URL."))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(emp: Employee) {
    const confirmed = window.confirm(`Are you sure you want to delete "${emp.name}"?`);
    if (!confirmed) return;
    try {
      await deleteEmployee(emp.id);
      setEmployees(prev => prev.filter(e => e.id !== emp.id));
    } catch {
      alert("Failed to delete employee. Please try again.");
    }
  }

  return (
    <>
      <div className="page-header">
        <h1>Employees</h1>
        <Link href="/employee/create" className="btn btn-primary">+ Add Employee</Link>
      </div>

      {loading && <p className="loading">Loading employees…</p>}
      {error   && <p className="error-msg" role="alert">{error}</p>}

      {!loading && !error && employees.length === 0 && (
        <p className="loading">No employees found. Add one!</p>
      )}

      {!loading && !error && employees.length > 0 && (
        <div className="emp-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Role</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp.id}>
                  <td>{emp.name}</td>
                  <td><span className="badge">{emp.department}</span></td>
                  <td>{emp.role}</td>
                  <td>{emp.email}</td>
                  <td>
                    <div className="actions-cell">
                      <Link href={`/employee/${emp.id}`} className="btn btn-secondary btn-sm">View</Link>
                      <button className="btn btn-secondary btn-sm" onClick={() => router.push(`/employee/edit/${emp.id}`)}>Edit</button>
                      <button className="btn btn-danger btn-sm" onClick={() => handleDelete(emp)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}