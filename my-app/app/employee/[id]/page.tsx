"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { getEmployee } from "../../../lib/api";
import type { Employee } from "../../../lib/api";

export default function EmployeeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [emp, setEmp] = useState<Employee | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getEmployee(id)
      .then(setEmp)
      .catch(() => setError("Employee not found."));
  }, [id]);

  if (error) return <p className="error-msg" role="alert">{error}</p>;
  if (!emp)  return <p className="loading">Loading…</p>;

  return (
    <>
      <Link href="/" className="back-link">← Back to list</Link>
      <article className="emp-detail">
        <h1>{emp?.name}</h1>
        <dl>
          <dt>Department</dt> <dd><span className="badge">{emp.department}</span></dd>
          <dt>Role</dt>       <dd>{emp?.role}</dd>
          <dt>Email</dt>      <dd>{emp?.email}</dd>
          <dt>Phone</dt>      <dd>{emp?.phone}</dd>
          <dt>Salary</dt>     <dd>${emp?.salary?.toLocaleString()}</dd>
        </dl>
        <div className="form-actions">
          <Link href={`/employee/edit/${emp.id}`} className="btn btn-primary">Edit</Link>
          <Link href="/" className="btn btn-secondary">Back</Link>
        </div>
      </article>
    </>
  );
}