"use client";

export default function SpaCustomersPage() {
  const customers = [
    { name: "Alice Johnson", email: "alice@example.com", visits: 5 },
    { name: "Bob Smith", email: "bob@example.com", visits: 3 },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Customers</h1>
      <p className="text-gray-600 mb-6">รายชื่อลูกค้าที่จองสปา พร้อมประวัติ</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Email</th>
            <th className="px-4 py-2 border">Visits</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {customers.map((c) => (
            <tr key={c.email}>
              <td className="px-4 py-2 border">{c.name}</td>
              <td className="px-4 py-2 border">{c.email}</td>
              <td className="px-4 py-2 border">{c.visits}</td>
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
