"use client";

export default function DrinkMenuPage() {
  const drinks = [
    { name: "Mojito", price: "$12" },
    { name: "Margarita", price: "$14" },
    { name: "Old Fashioned", price: "$15" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Drink Menu</h1>
      <p className="text-gray-600 mb-6">
        จัดการเมนูเครื่องดื่ม เพิ่ม / แก้ไข / ลบ
      </p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Drink</th>
            <th className="px-4 py-2 border">Price</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {drinks.map((drink) => (
            <tr key={drink.name}>
              <td className="px-4 py-2 border">{drink.name}</td>
              <td className="px-4 py-2 border">{drink.price}</td>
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
