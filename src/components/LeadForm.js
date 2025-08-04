"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function LeadForm() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", serviceType: "", message: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        body: JSON.stringify(form),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        setForm({ name: "", email: "", phone: "", serviceType: "", message: "" });
        setSuccess(true);
      }
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto p-6 bg-gray-50 rounded-xl">
      <input name="name" value={form.name} onChange={handleChange} placeholder="Name" className="w-full p-2 border rounded" required />
      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email" className="w-full p-2 border rounded" required />
      <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone" className="w-full p-2 border rounded" />
      <select name="serviceType" value={form.serviceType} onChange={handleChange} className="w-full p-2 border rounded">
        <option value="">Select a service</option>
        <option value="Plumbing">Plumbing</option>
        <option value="Electrical">Electrical</option>
        <option value="Roofing">Roofing</option>
        <option value="General">General</option>
      </select>
      <textarea name="message" value={form.message} onChange={handleChange} placeholder="Describe your issue..." className="w-full p-2 border rounded" required />
      <Button disabled={loading} type="submit">{loading ? "Sending..." : "Submit Request"}</Button>
      {success && <p className="text-green-600 mt-2">Your request has been submitted.</p>}
    </form>
  );
}
