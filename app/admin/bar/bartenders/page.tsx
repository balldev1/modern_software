"use client";

export default function BartendersPage() {
  const bartenders = [
    { name: "Alice", shift: "Day" },
    { name: "Bob", shift: "Night" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Bartenders</h1>
      <p className="text-gray-600 mb-6">จัดการพนักงานและตารางกะ</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Shift</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bartenders.map((b) => (
            <tr key={b.name}>
              <td className="px-4 py-2 border">{b.name}</td>
              <td className="px-4 py-2 border">{b.shift}</td>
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
