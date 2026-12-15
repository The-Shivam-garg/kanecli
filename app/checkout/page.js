"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PLAN, computeTotal } from "../../lib/pricing";

export default function Checkout() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [code, setCode] = useState("");
  const [applied, setApplied] = useState("");

  useEffect(() => {
    const raw = sessionStorage.getItem("user");
    if (!raw) router.replace("/signup");
    else setUser(JSON.parse(raw));
  }, [router]);

  if (!user) return null;
  const total = computeTotal(PLAN.price, applied);

  function placeOrder() {
    sessionStorage.setItem("order", JSON.stringify({ email: user.email, total }));
    router.push("/confirmation");
  }

  return (
    <main>
      <h1>Checkout</h1>
      <p>Signed in as {user.email}</p>
      <p>{PLAN.name}: ${PLAN.price.toFixed(2)}</p>
      <div style={{ display: "flex", gap: 8 }}>
        <input placeholder="Coupon code" value={code} onChange={(e) => setCode(e.target.value)} data-testid="coupon" />
        <button onClick={() => setApplied(code)} data-testid="apply-coupon">Apply</button>
      </div>
      <h2 data-testid="total">Total: ${total.toFixed(2)}</h2>
      <button onClick={placeOrder} data-testid="place-order">Place order</button>
    </main>
  );
}
