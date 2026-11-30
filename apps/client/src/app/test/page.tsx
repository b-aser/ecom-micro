"use server";
import { authClient } from "@/lib/auth-client";
import { cookies } from "next/headers";

export default async function TestPage() {
  const cookieStore = await cookies();
  //   console.log(cookieStore.get("better-auth.session_data")?.value);
  const token = cookieStore.get("better-auth.session_data")?.value;
  const resProduct = await fetch("http://localhost:8003/test", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const dataProduct = await resProduct.json();
  console.log(dataProduct);

  const resOrder = await fetch("http://localhost:8002/test", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const dataOrder = await resOrder.json();
  console.log(dataOrder);

  const resPayment = await fetch("http://localhost:8001/test", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  const dataPayment = await resPayment.json();
  console.log(dataPayment);

  return (
    <div>
      <h1>Test</h1>
    </div>
  );
}
