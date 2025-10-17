"use client";

import { ChangeEvent, useState } from "react";
import Input from "../components/login/InputField";

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const loginUser = [{
    title: "Email",
    type: 'email',
    placeholder: "Enter Your Email...",
    value: form.email,
    onChange: (e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, email: e.target.value })
  }, {
    title: "Password",
    type: 'password',
    placeholder: "Enter Your Password...",
    value: form.password,
    onChange: (e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, password: e.target.value })
  }];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setMessage(data.error || `Welcome ${data.user?.name}!`);
  };

  return (
      <div className="flex flex-col items-center justify-center bg-white w-full">
        <h1>🔑 Login</h1>
        <form onSubmit={handleLogin}>
          {loginUser.map((field, index) => (
            <div key={index} style={{ marginBottom: 10 }}>
              <Input
              title={field.title}
                type={field.type}
                placeholder={field.placeholder}
                value={field.value}
                onChange={field.onChange}
              />
            </div>
          ))}
        </form>
          <button className="bg-black text-white px-6 py-3 rounded" type="submit">Login</button>
        <p className="">{message}</p>
      </div>
  );
}
