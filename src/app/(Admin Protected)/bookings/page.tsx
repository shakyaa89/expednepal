export default function Page() {
  const bookings = [
    {
      id: 1,
      name: "Shakyaa",
      expedition: "Everest Base Camp",
      amount: "$1200",
      status: "Confirmed",
      date: "2025-11-20",
    },
    {
      id: 2,
      name: "Maharjan",
      expedition: "Annapurna Circuit",
      amount: "$900",
      status: "Pending",
      date: "2025-11-22",
    },
    {
      id: 3,
      name: "Bajracharya",
      expedition: "Poon Hill Trek",
      amount: "$250",
      status: "Cancelled",
      date: "2025-11-23",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Recent Bookings</h1>
      </div>

      <div className="bg-white rounded shadow-sm p-4">
        {/* Desktop Table */}
        <div className="overflow-x-auto hidden md:block">
          <table className="w-full text-left">
            <thead>
              <tr className="text-sm text-gray-600 border-b">
                <th className="py-2">Date</th>
                <th className="py-2">Name</th>
                <th className="py-2">Expedition</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Status</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b.id} className="border-b last:border-b-0 text-sm">
                  <td className="py-3">{b.date}</td>
                  <td className="py-3">{b.name}</td>
                  <td className="py-3">{b.expedition}</td>
                  <td className="py-3">{b.amount}</td>
                  <td className="py-3">{b.status}</td>
                  <td className="py-3">
                    <button className="px-3 py-1 bg-[#144736] text-white rounded text-sm">
                      Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="md:hidden space-y-4">
          {bookings.map((b) => (
            <div
              key={b.id}
              className="border rounded p-4 shadow-sm flex flex-col gap-2"
            >
              <div className="flex justify-between text-sm text-gray-500">
                <span>Date:</span>
                <span>{b.date}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Name:</span>
                <span>{b.name}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Expedition:</span>
                <span>{b.expedition}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Amount:</span>
                <span>{b.amount}</span>
              </div>
              <div className="flex justify-between text-sm text-gray-500">
                <span>Status:</span>
                <span>{b.status}</span>
              </div>
              <div className="flex justify-end mt-2">
                <button className="px-3 py-1 bg-[#144736] text-white rounded text-sm">
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
