"use client";

export default function AddAdminPage() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Add New Admin</h1>
      <p className="text-gray-600 mb-6">
        กรอกข้อมูลเพื่อสร้างบัญชีผู้ดูแลระบบใหม่
      </p>

      <form className="max-w-lg space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Name</label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Email</label>
          <input
            type="email"
            placeholder="john@example.com"
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Role</label>
          <select className="w-full border px-3 py-2 rounded">
            <option>Super Admin</option>
            <option>Admin</option>
          </select>
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-green-500 text-white rounded">
          Add Admin
        </button>
      </form>
    </>
  );
}
