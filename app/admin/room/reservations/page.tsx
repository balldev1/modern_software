export default function RoomReservationsPage() {
  const reservations = [
    { room: 101, guest: "Alice", status: "Checked-in" },
    { room: 201, guest: "Bob", status: "Pending Payment" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Reservations</h1>
      <p className="text-gray-600 mb-6">ดูรายการการจองทั้งหมด พร้อมสถานะ</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Room</th>
            <th className="px-4 py-2 border">Guest</th>
            <th className="px-4 py-2 border">Status</th>
            <th className="px-4 py-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {reservations.map((res, i) => (
            <tr key={i}>
              <td className="px-4 py-2 border">{res.room}</td>
              <td className="px-4 py-2 border">{res.guest}</td>
              <td className="px-4 py-2 border">{res.status}</td>
              <td className="px-4 py-2 border flex gap-2">
                <button className="px-2 py-1 bg-blue-500 text-white rounded">
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
