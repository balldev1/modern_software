export default function SwimmingMaintenancePage() {
  const tasks = [
    { pool: "Main Pool", task: "Change Water", status: "Pending" },
    { pool: "Kids Pool", task: "Check Chlorine", status: "Completed" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Maintenance</h1>
      <p className="text-gray-600 mb-6">จัดการงานบำรุงรักษาสระ</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Pool</th>
            <th className="px-4 py-2 border">Task</th>
            <th className="px-4 py-2 border">Status</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((t, i) => (
            <tr key={i}>
              <td className="px-4 py-2 border">{t.pool}</td>
              <td className="px-4 py-2 border">{t.task}</td>
              <td className="px-4 py-2 border">{t.status}</td>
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
