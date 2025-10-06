export default function SwimmingEquipmentPage() {
  const equipment = [
    { name: "Life Rings", status: "Available" },
    { name: "Kickboards", status: "Under Maintenance" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Pool Equipment</h1>
      <p className="text-gray-600 mb-6">
        จัดการอุปกรณ์ เช่น ห่วงยาง, บอร์ด, เครื่องกรองน้ำ
      </p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Equipment</th>
            <th className="px-4 py-2 border">Status</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {equipment.map((e) => (
            <tr key={e.name}>
              <td className="px-4 py-2 border">{e.name}</td>
              <td className="px-4 py-2 border">{e.status}</td>
              <td className="px-4 py-2 border flex gap-2">
                <button className="px-2 py-1 bg-blue-500 text-white rounded">
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
