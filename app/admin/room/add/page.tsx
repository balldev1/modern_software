export default function AddRoomPage() {
  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Add New Room</h1>
      <p className="text-gray-600 mb-6">
        เพิ่มข้อมูลห้องใหม่ เช่น หมายเลข, ประเภท, ราคา, รูปภาพ
      </p>

      <form className="max-w-lg space-y-4">
        <div>
          <label className="block mb-1 font-semibold">Room Number</label>
          <input
            type="text"
            className="w-full border px-3 py-2 rounded"
            placeholder="101"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Type</label>
          <select className="w-full border px-3 py-2 rounded">
            <option>Standard</option>
            <option>Deluxe</option>
            <option>Suite</option>
          </select>
        </div>
        <div>
          <label className="block mb-1 font-semibold">Price</label>
          <input
            type="text"
            className="w-full border px-3 py-2 rounded"
            placeholder="$100"
          />
        </div>
        <div>
          <label className="block mb-1 font-semibold">Images</label>
          <input
            type="file"
            multiple
            className="w-full border px-3 py-2 rounded"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-green-500 text-white rounded">
          Add Room
        </button>
      </form>
    </>
  );
}
