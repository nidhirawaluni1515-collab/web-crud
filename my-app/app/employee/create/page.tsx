"use client";
import { createEmployee } from "../../../lib/api";
import EmployeeForm from "../../components/EmployeeForm";

export default function CreateEmployeePage() {
  return (
    <>
      <h1>Add New Employee</h1>
      <EmployeeForm onSubmit={async (data) => { await createEmployee(data); }} submitLabel="Create Employee" />
    </>
  );
}