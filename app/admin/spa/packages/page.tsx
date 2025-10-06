"use client";

export default function SpaPackagesPage() {
  const packages = [
    { name: "Couple Package", price: "$150" },
    { name: "Weekend Package", price: "$120" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Packages</h1>
      <p className="text-gray-600 mb-6">แพ็กเกจโปรโมชั่น</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Package</th>
            <th className="px-4 py-2 border">Price</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {packages.map((p) => (
            <tr key={p.name}>
              <td className="px-4 py-2 border">{p.name}</td>
              <td className="px-4 py-2 border">{p.price}</td>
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
