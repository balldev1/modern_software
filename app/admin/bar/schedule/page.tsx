"use client";

export default function SchedulePage() {
  const events = [
    { name: "Happy Hour", time: "17:00 - 19:00" },
    { name: "Live Band", time: "20:00 - 22:00" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Schedule</h1>
      <p className="text-gray-600 mb-6">จัดการตารางกิจกรรมและโปรโมชั่น</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Event</th>
            <th className="px-4 py-2 border">Time</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e) => (
            <tr key={e.name}>
              <td className="px-4 py-2 border">{e.name}</td>
              <td className="px-4 py-2 border">{e.time}</td>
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
