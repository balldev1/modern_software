"use client";

export default function OrdersPage() {
  const orders = [
    { customer: "John Doe", drink: "Mojito", quantity: 2, total: "$24" },
    { customer: "Jane Smith", drink: "Margarita", quantity: 1, total: "$14" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Orders</h1>
      <p className="text-gray-600 mb-6">ตรวจสอบออร์เดอร์ทั้งหมดในบาร์</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Customer</th>
            <th className="px-4 py-2 border">Drink</th>
            <th className="px-4 py-2 border">Quantity</th>
            <th className="px-4 py-2 border">Total</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o, i) => (
            <tr key={i}>
              <td className="px-4 py-2 border">{o.customer}</td>
              <td className="px-4 py-2 border">{o.drink}</td>
              <td className="px-4 py-2 border">{o.quantity}</td>
              <td className="px-4 py-2 border">{o.total}</td>
              <td className="px-4 py-2 border flex gap-2">
                <button className="px-2 py-1 bg-blue-500 text-white rounded">
                  Edit
                </button>
                <button className="px-2 py-1 bg-red-500 text-white rounded">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
