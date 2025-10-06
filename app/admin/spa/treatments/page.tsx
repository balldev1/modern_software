"use client";

export default function SpaTreatmentsPage() {
  const treatments = [
    { name: "Massage", duration: "60 min", price: "$80" },
    { name: "Facial", duration: "45 min", price: "$70" },
    { name: "Body Scrub", duration: "50 min", price: "$90" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Treatments</h1>
      <p className="text-gray-600 mb-6">จัดการประเภทบริการ</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Treatment</th>
            <th className="px-4 py-2 border">Duration</th>
            <th className="px-4 py-2 border">Price</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {treatments.map((t) => (
            <tr key={t.name}>
              <td className="px-4 py-2 border">{t.name}</td>
              <td className="px-4 py-2 border">{t.duration}</td>
              <td className="px-4 py-2 border">{t.price}</td>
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
