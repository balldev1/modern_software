export default function FitnessMembersPage() {
  const members = [
    { name: "Alice", email: "alice@example.com", membership: "Monthly" },
    { name: "Bob", email: "bob@example.com", membership: "Yearly" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Members</h1>
      <p className="text-gray-600 mb-6">
        จัดการสมาชิกฟิตเนส เช่น เพิ่ม / ลบ / ต่ออายุ
      </p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Email</th>
            <th className="px-4 py-2 border">Membership</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.email}>
              <td className="px-4 py-2 border">{member.name}</td>
              <td className="px-4 py-2 border">{member.email}</td>
              <td className="px-4 py-2 border">{member.membership}</td>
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
