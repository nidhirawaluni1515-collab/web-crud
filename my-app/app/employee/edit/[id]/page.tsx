"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getEmployee, updateEmployee } from "../../../../lib/api";
import type { Employee, EmployeeInput } from "../../../../lib/api";
import EmployeeForm from "../../../components/EmployeeForm";

export default function EditEmployeePage() {
  const { id } = useParams<{ id: string }>();
  const [employee, setEmployee] = useState<Employee | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getEmployee(id)
      .then(setEmployee)
      .catch(() => setError("Employee not found."));
  }, [id]);

  async function handleUpdate(data: EmployeeInput) {
    await updateEmployee(id, data);
  }

  if (error)     return <p className="error-msg" role="alert">{error}</p>;
  if (!employee) return <p className="loading">Loading…</p>;

  return (
    <>
      <Link href="/" className="back-link">← Back to list</Link>
      <h1>Edit: {employee.name}</h1>
      <EmployeeForm initial={employee} onSubmit={handleUpdate} submitLabel="Save Changes" />
    </>
  );
}