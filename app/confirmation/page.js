"use client";
import { useEffect, useState } from "react";

export default function Confirmation() {
  const [order, setOrder] = useState(null);
  useEffect(() => {
    const raw = sessionStorage.getItem("order");
    if (raw) setOrder(JSON.parse(raw));
  }, []);
  if (!order) return <main><p>No order found.</p></main>;
  return (
    <main>
      <h1 data-testid="confirmation">Order confirmed</h1>
      <p>Receipt sent to {order.email}</p>
      <p data-testid="charged">You were charged ${order.total.toFixed(2)}</p>
    </main>
  );
}
