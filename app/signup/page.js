"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return setError("Enter a valid email address.");
    if (password.length < 8) return setError("Password must be at least 8 characters.");
    sessionStorage.setItem("user", JSON.stringify({ email }));
    router.push("/checkout");
  }

  return (
    <main>
      <h1>Create your account</h1>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12 }}>
        <label>Email
          <input name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="email" style={{ width: "100%" }} />
        </label>
        <label>Password
          <input name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} data-testid="password" style={{ width: "100%" }} />
        </label>
        {error && <p role="alert" style={{ color: "crimson" }}>{error}</p>}
        <button type="submit" data-testid="signup-submit">Sign up</button>
      </form>
    </main>
  );
}
