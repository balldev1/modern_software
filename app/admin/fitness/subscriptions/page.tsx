export default function FitnessSubscriptionsPage() {
  const subs = [
    { name: "Monthly Plan", price: "$50" },
    { name: "Yearly Plan", price: "$500" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Subscriptions</h1>
      <p className="text-gray-600 mb-6">ดูและจัดการแพ็กเกจสมาชิก</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Price</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {subs.map((sub) => (
            <tr key={sub.name}>
              <td className="px-4 py-2 border">{sub.name}</td>
              <td className="px-4 py-2 border">{sub.price}</td>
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
