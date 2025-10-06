export default function SwimmingSettingsPage() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Settings</h1>
      <p className="text-gray-600 mb-6">
        ตั้งค่าทั่วไป เช่น เวลาทำการ, ราคาค่าบริการ
      </p>

      <form className="max-w-lg space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Opening Time</label>
          <input type="time" className="w-full border px-3 py-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Closing Time</label>
          <input type="time" className="w-full border px-3 py-2 rounded" />
        </div>

        <div>
          <label className="block mb-1 font-semibold">Price per Hour</label>
          <input type="number" className="w-full border px-3 py-2 rounded" />
        </div>

        <button className="px-4 py-2 bg-blue-500 text-white rounded">
          Save Settings
        </button>
      </form>
    </>
  );
}
