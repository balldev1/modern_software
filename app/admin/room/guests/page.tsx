export default function RoomGuestsPage() {
  const guests = [
    { name: "Alice", email: "alice@example.com", history: "3 bookings" },
    { name: "Bob", email: "bob@example.com", history: "1 booking" },
  ];

  return (
    <>
      <h1 className="text-2xl font-bold mb-6">Guests</h1>
      <p className="text-gray-600 mb-6">รายชื่อผู้เข้าพัก พร้อมประวัติการจอง</p>

      <table className="min-w-full border border-gray-200">
        <thead className="bg-zinc-100">
          <tr>
            <th className="px-4 py-2 border">Name</th>
            <th className="px-4 py-2 border">Email</th>
            <th className="px-4 py-2 border">Booking History</th>
          </tr>
        </thead>
        <tbody>
          {guests.map((guest) => (
            <tr key={guest.email}>
              <td className="px-4 py-2 border">{guest.name}</td>
              <td className="px-4 py-2 border">{guest.email}</td>
              <td className="px-4 py-2 border">{guest.history}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
