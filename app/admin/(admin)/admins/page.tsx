"use client";

export default function AdminsPage() {
  const admins = [
    { name: "John Doe", email: "john@example.com", role: "Super Admin" },
    { name: "Jane Smith", email: "jane@example.com", role: "Admin" },
    { name: "Bob Lee", email: "bob@example.com", role: "Admin" },
  ];

  return (
    <>
      {/* Main Content */}
      <h1 className="text-2xl font-bold mb-6">All Admins</h1>
      <p className="text-gray-600 mb-6">
        รายชื่อผู้ดูแลระบบทั้งหมด สามารถแก้ไขหรือลบข้อมูลได้
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-200">
          <thead className="bg-zinc-100">
            <tr>
              <th className="px-4 py-2 border">Name</th>
              <th className="px-4 py-2 border">Email</th>
              <th className="px-4 py-2 border">Role</th>
              <th className="px-4 py-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.map((admin) => (
              <tr key={admin.email}>
                <td className="px-4 py-2 border">{admin.name}</td>
                <td className="px-4 py-2 border">{admin.email}</td>
                <td className="px-4 py-2 border">{admin.role}</td>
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
      </div>
    </>
  );
}
