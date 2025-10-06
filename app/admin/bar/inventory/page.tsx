"use client";

export default function InventoryPage() {
  const items = [
    { name: "Vodka", stock: 12 },
    { name: "Rum", stock: 8 },
    { name: "Ice Cubes", stock: 50 },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Inventory</h1>
      <p className="text-gray-600 mb-6">จัดการวัตถุดิบและสต็อก</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Item</th>
            <th className="px-4 py-2 border">Stock</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.name}>
              <td className="px-4 py-2 border">{item.name}</td>
              <td className="px-4 py-2 border">{item.stock}</td>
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
