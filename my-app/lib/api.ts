export interface Employee {
  id: string;
  name: string;
  department: string;
  role: string;
  email: string;
  phone: string;
  salary: number;
}

export type EmployeeInput = Omit<Employee, "id">;
 const NEXT_PUBLIC_API_URL="https://69cf5f6ba4647a9fc6754e56.mockapi.io/api/v1/employees";

const BASE_URL =NEXT_PUBLIC_API_URL as string;
const HEADERS = { "content-type": "application/json" };

export async function getEmployees(): Promise<Employee[]> {
  const res = await fetch(BASE_URL, { method: "GET", headers: HEADERS, cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch employees");
  return res.json();
}

export async function getEmployee(id: string): Promise<Employee> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "GET", headers: HEADERS, cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch employee");
  return res.json();
}

export async function createEmployee(data: EmployeeInput): Promise<Employee> {
  const res = await fetch(BASE_URL, { method: "POST", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) throw new Error("Failed to create employee");
  return res.json();
}

export async function updateEmployee(id: string, data: EmployeeInput): Promise<Employee> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "PUT", headers: HEADERS, body: JSON.stringify(data) });
  if (!res.ok) throw new Error("Failed to update employee");
  return res.json();
}

export async function deleteEmployee(id: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/${id}`, { method: "DELETE", headers: HEADERS });
  if (!res.ok) throw new Error("Failed to delete employee");
}