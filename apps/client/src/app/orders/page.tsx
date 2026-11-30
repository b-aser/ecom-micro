import { cookies } from "next/headers";

export default async function OrderPage() {
  const cookieStore = await cookies();
  // Forward the session cookie to product-service
  const res = await fetch("http://localhost:8003/test", {
    headers: {
      Cookie: cookieStore.toString(),
    },
    cache: "no-store",
  });

  const data = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Orders Page</h1>
      <pre className="p-4 bg-muted rounded-lg text-sm">
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}
