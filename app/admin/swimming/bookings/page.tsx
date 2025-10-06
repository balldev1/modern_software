export default function SwimmingBookingsPage() {
  const bookings = [
    { time: "10:00-11:00", className: "Yoga Pool", member: "Alice" },
    { time: "11:00-12:00", className: "HIIT", member: "Bob" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Bookings</h1>
      <p className="text-gray-600 mb-6">
        จัดการการจองสระ เช่น คลาสว่ายน้ำ / การเช่าเป็นรอบเวลา
      </p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Time</th>
            <th className="px-4 py-2 border">Class</th>
            <th className="px-4 py-2 border">Member</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((b, i) => (
            <tr key={i}>
              <td className="px-4 py-2 border">{b.time}</td>
              <td className="px-4 py-2 border">{b.className}</td>
              <td className="px-4 py-2 border">{b.member}</td>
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
