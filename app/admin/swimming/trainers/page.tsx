export default function SwimmingTrainersPage() {
  const trainers = [
    { name: "Coach Mike", specialty: "HIIT" },
    { name: "Coach Anna", specialty: "Yoga" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Trainers</h1>
      <p className="text-gray-600 mb-6">จัดการโค้ชสอนว่ายน้ำ</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Specialty</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {trainers.map((t) => (
            <tr key={t.name}>
              <td className="px-4 py-2 border">{t.name}</td>
              <td className="px-4 py-2 border">{t.specialty}</td>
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
