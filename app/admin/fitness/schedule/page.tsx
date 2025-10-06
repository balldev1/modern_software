export default function FitnessSchedulePage() {
  const classes = [
    { name: "Yoga", day: "Monday", time: "08:00-09:00" },
    { name: "HIIT", day: "Tuesday", time: "18:00-19:00" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Class Schedule</h1>
      <p className="text-gray-600 mb-6">จัดการตารางคลาสออกกำลังกาย</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Class</th>
            <th className="px-4 py-2 border">Day</th>
            <th className="px-4 py-2 border">Time</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((cls) => (
            <tr key={cls.name + cls.day}>
              <td className="px-4 py-2 border">{cls.name}</td>
              <td className="px-4 py-2 border">{cls.day}</td>
              <td className="px-4 py-2 border">{cls.time}</td>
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
