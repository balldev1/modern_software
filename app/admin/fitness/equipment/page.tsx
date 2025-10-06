export default function FitnessEquipmentPage() {
  const equipment = [
    { name: "Treadmill", status: "Good" },
    { name: "Dumbbell Set", status: "Maintenance" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Equipment</h1>
      <p className="text-gray-600 mb-6">
        จัดการอุปกรณ์ฟิตเนส สถานะ และซ่อมบำรุง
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
          {equipment.map((eq) => (
            <tr key={eq.name}>
              <td className="px-4 py-2 border">{eq.name}</td>
              <td className="px-4 py-2 border">{eq.status}</td>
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
