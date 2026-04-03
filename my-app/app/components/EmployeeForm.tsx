"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Employee, EmployeeInput } from "../../lib/api";

interface Props {
  initial?: Employee;
  onSubmit: (data: EmployeeInput) => Promise<void>;
  submitLabel: string;
}

const DEPARTMENTS = [
  "Engineering", "Marketing", "Sales",
  "HR", "Finance", "Operations", "Design", "Legal",
];

const empty: EmployeeInput = {
  name: "", department: "", role: "", email: "", phone: "", salary: 0,
};

export default function EmployeeForm({ initial, onSubmit, submitLabel }: Props) {
  const router = useRouter();
  const [form, setForm] = useState<EmployeeInput>(
    initial
      ? { name: initial.name, department: initial.department, role: initial.role, email: initial.email, phone: initial.phone, salary: initial.salary }
      : empty
  );
  const [errors, setErrors] = useState<Partial<Record<keyof EmployeeInput, string>>>({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(false);

  function set<K extends keyof EmployeeInput>(key: K, val: EmployeeInput[K]) {
    setForm(prev => ({ ...prev, [key]: val }));
    setErrors(prev => ({ ...prev, [key]: "" }));
  }

  function validate(): boolean {
    const e: Partial<Record<keyof EmployeeInput, string>> = {};
    if (!(form.name ?? "").trim())       e.name       = "Name is required.";
    if (!form.department)                e.department = "Please select a department.";
    if (!(form.role ?? "").trim())       e.role       = "Role is required.";
    if (!(form.email ?? "").trim())      e.email      = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Enter a valid email address.";
    if (!(form.phone ?? "").trim())      e.phone      = "Phone is required.";
    else if (!/^\+?[\d\s\-().]{7,}$/.test(form.phone))       e.phone = "Enter a valid phone number.";
    if (!form.salary || form.salary <= 0) e.salary = "Salary must be greater than 0.";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setApiError("");
    try {
      await onSubmit({
        ...form,
        name: (form.name ?? "").trim(),
        role: (form.role ?? "").trim(),
        email: (form.email ?? "").trim(),
        phone: (form.phone ?? "").trim(),
        salary: Number(form.salary ?? 0),
      });
      router.push("/");
    } catch {
      setApiError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="form-wrap" aria-label="Employee form">
      {apiError && <p className="error-msg" role="alert">{apiError}</p>}

      <div className="form-group">
        <label htmlFor="name">Full Name *</label>
        <input id="name" type="text" value={form.name} onChange={e => set("name", e.target.value)} />
        {errors.name && <span className="field-error" role="alert">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="department">Department *</label>
        <select id="department" value={form.department} onChange={e => set("department", e.target.value)}>
          <option value="">— Select department —</option>
          {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
        </select>
        {errors.department && <span className="field-error" role="alert">{errors.department}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="role">Role / Job Title *</label>
        <input id="role" type="text" value={form.role} onChange={e => set("role", e.target.value)} />
        {errors.role && <span className="field-error" role="alert">{errors.role}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email *</label>
        <input id="email" type="email" value={form.email} onChange={e => set("email", e.target.value)} />
        {errors.email && <span className="field-error" role="alert">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="phone">Phone *</label>
        <input id="phone" type="tel" value={form.phone} onChange={e => set("phone", e.target.value)} placeholder="+1 555 000 0000" />
        {errors.phone && <span className="field-error" role="alert">{errors.phone}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="salary">Salary (USD) *</label>
        <input id="salary" type="number" min={1} value={form.salary} onChange={e => set("salary", Number(e.target.value))} />
        {errors.salary && <span className="field-error" role="alert">{errors.salary}</span>}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? "Saving…" : submitLabel}
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => router.back()}>
          Cancel
        </button>
      </div>
    </form>
  );
}