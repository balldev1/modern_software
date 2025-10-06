export default function FitnessSettingsPage() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Fitness Settings</h1>
      <p className="text-gray-600 mb-6">
        ตั้งค่าเวลาเปิด-ปิด, ราคาคลาส และอื่น ๆ
      </p>

      <form className="max-w-lg space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Opening Hours</label>
          <input
            type="text"
            placeholder="06:00 - 22:00"
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Class Price</label>
          <input
            type="text"
            placeholder="$10 per class"
            className="w-full border px-3 py-2 rounded"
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
