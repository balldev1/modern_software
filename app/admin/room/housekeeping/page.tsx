export default function HousekeepingPage() {
  const tasks = [
    { room: 101, status: "Cleaned" },
    { room: 201, status: "Pending" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Housekeeping</h1>
      <p className="text-gray-600 mb-6">จัดการงานทำความสะอาด</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Room</th>
            <th className="px-4 py-2 border">Status</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task, i) => (
            <tr key={i}>
              <td className="px-4 py-2 border">{task.room}</td>
              <td className="px-4 py-2 border">{task.status}</td>
              <td className="px-4 py-2 border flex gap-2">
                <button className="px-2 py-1 bg-blue-500 text-white rounded">
                  Update
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
