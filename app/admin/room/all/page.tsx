export default function AllRoomsPage() {
  const rooms = [
    { number: 101, type: "Standard", price: "$100" },
    { number: 201, type: "Deluxe", price: "$150" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">All Rooms</h1>
      <p className="text-gray-600 mb-6">
        รายการห้องทั้งหมด สามารถค้นหา / แก้ไข / ลบ
      </p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Room No.</th>
            <th className="px-4 py-2 border">Type</th>
            <th className="px-4 py-2 border">Price</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room) => (
            <tr key={room.number}>
              <td className="px-4 py-2 border">{room.number}</td>
              <td className="px-4 py-2 border">{room.type}</td>
              <td className="px-4 py-2 border">{room.price}</td>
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
