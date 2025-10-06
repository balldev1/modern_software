"use client";

export default function SpaAppointmentsPage() {
  const appointments = [
    {
      customer: "Alice Johnson",
      treatment: "Massage",
      date: "2025-10-07",
      time: "10:00",
    },
    {
      customer: "Bob Smith",
      treatment: "Facial",
      date: "2025-10-07",
      time: "12:00",
    },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Appointments</h1>
      <p className="text-gray-600 mb-6">จัดการการจอง (วันเวลา, พนักงาน)</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Customer</th>
            <th className="px-4 py-2 border">Treatment</th>
            <th className="px-4 py-2 border">Date</th>
            <th className="px-4 py-2 border">Time</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((a, i) => (
            <tr key={i}>
              <td className="px-4 py-2 border">{a.customer}</td>
              <td className="px-4 py-2 border">{a.treatment}</td>
              <td className="px-4 py-2 border">{a.date}</td>
              <td className="px-4 py-2 border">{a.time}</td>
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
