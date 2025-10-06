export default function RoomSettingsPage() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Room Settings</h1>
      <p className="text-gray-600 mb-6">ตั้งค่าหมวดห้อง, Rate, Tax ฯลฯ</p>

      <form className="max-w-lg space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Room Categories</label>
          <input
            type="text"
            className="w-full border px-3 py-2 rounded"
            placeholder="Standard, Deluxe, Suite"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Default Tax (%)</label>
          <input
            type="number"
            className="w-full border px-3 py-2 rounded"
            placeholder="7"
          />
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
