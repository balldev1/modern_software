"use client";

export default function AdminSettingsPage() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Admin Settings</h1>
      <p className="text-gray-600 mb-6">
        ตั้งค่าความปลอดภัยและสิทธิ์ของผู้ดูแลระบบ
      </p>

      <form className="max-w-lg space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Require 2FA</label>
          <select className="w-full border px-3 py-2 rounded">
            <option>Enabled</option>
            <option>Disabled</option>
          </select>
        </div>

        <div>
          <label className="block mb-1 font-semibold">Password Policy</label>
          <select className="w-full border px-3 py-2 rounded">
            <option>Strong</option>
            <option>Medium</option>
            <option>Weak</option>
          </select>
        </div>

        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded">
          Save Settings
        </button>
      </form>
    </>
  );
}
