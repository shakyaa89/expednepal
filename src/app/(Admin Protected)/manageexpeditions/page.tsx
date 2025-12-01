import Link from "next/link";

export default function Page() {
  const expeditions = [
    { id: 1, title: "Everest Base Camp", duration: "10 Days", difficulty: "Advanced", price: "$1200" },
    { id: 2, title: "Annapurna Circuit", duration: "10 Days", difficulty: "Intermediate", price: "$950" },
    { id: 3, title: "Poon Hill Trek", duration: "5 Days", difficulty: "Beginner", price: "$250" },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Manage Expeditions</h1>
        <Link href="/admin/addexpedition" className="px-4 py-2 bg-[#144736] text-white rounded">Add Expedition</Link>
      </div>

      <div className="bg-white rounded shadow-sm p-4">
        <table className="w-full text-left">
          <thead>
            <tr className="text-sm text-gray-600 border-b">
              <th className="py-2">Title</th>
              <th className="py-2">Duration</th>
              <th className="py-2">Difficulty</th>
              <th className="py-2">Price</th>
              <th className="py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {expeditions.map((e) => (
              <tr key={e.id} className="border-b last:border-b-0">
                <td className="py-3">{e.title}</td>
                <td className="py-3">{e.duration}</td>
                <td className="py-3">{e.difficulty}</td>
                <td className="py-3">{e.price}</td>
                <td className="py-3">
                  <div className="flex items-center gap-2">
                    <Link href={`#`} className="px-3 py-1 border border-[#144736] text-[#144736] rounded text-sm">Edit</Link>
                    <button className="px-3 py-1 bg-red-100 text-red-800 rounded text-sm">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
