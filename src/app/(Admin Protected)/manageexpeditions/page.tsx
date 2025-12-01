import Link from "next/link";

interface Expedition {
  id: number;
  title: string;
  location: string;
  duration: string;
  difficulty: string;
  price: string;
  budget: "low" | "medium" | "high";
  image: string;
}

export default function Page() {
  const expeditions: Expedition[] = [
    {
      id: 1,
      title: "Everest Base Camp",
      location: "Nepal",
      duration: "10 Days",
      difficulty: "Advanced",
      price: "$1,299",
      budget: "high",
      image:
        "https://cdn.kimkim.com/files/a/content_articles/featured_photos/37786fcfb640790d93bf797034b871606f3f8768/big-b2f4246db6a80e1506d6e26943670b54.jpg",
    },
    {
      id: 2,
      title: "Annapurna Circuit",
      location: "Nepal",
      duration: "10 Days",
      difficulty: "Intermediate",
      price: "$1,299",

      budget: "medium",
      image:
        "https://www.intrepidtravel.com/adventures/wp-content/uploads/2018/05/Hiker-800.jpg",
    },
    {
      id: 3,
      title: "Langtang Valley",
      location: "Nepal",
      duration: "10 Days",
      difficulty: "Beginner",
      price: "$1,299",

      budget: "low",
      image:
        "https://nepalhikingadventure.com/wp-content/uploads/2019/07/Langtang_Lerung.jpg",
    },
    {
      id: 4,
      title: "Mardi Himal",
      location: "Nepal",
      duration: "10 Days",
      difficulty: "Intermediate",
      price: "$1,299",

      budget: "medium",
      image:
        "https://images.squarespace-cdn.com/content/v1/583243e64402433d874f1b16/2c6fc5f4-0b62-4a27-9967-517ca22c7132/shutterstock_1235207290.jpg",
    },
    {
      id: 5,
      title: "Gosaikunda Trek",
      location: "Nepal",
      duration: "10 Days",
      difficulty: "Beginner",
      price: "$1,299",

      budget: "low",
      image:
        "https://mosaicadventure.com/wp-content/uploads/2019/07/gosaikunda-trek-1024x592.jpg",
    },
    {
      id: 6,
      title: "Kanchenjunga Base Camp",
      location: "Nepal",
      duration: "10 Days",
      difficulty: "Advanced",
      price: "$1,299",

      budget: "high",
      image:
        "https://media.greenvalleynepaltreks.com/uploads/fullbanner/kanchenjunga-base-camp-trek.webp",
    },
    {
      id: 7,
      title: "Manaslu Circuit Trek",
      location: "Nepal",
      duration: "12 Days",
      difficulty: "Advanced",
      price: "$1,299",

      budget: "high",
      image:
        "https://www.adventurepeaks.com/site/assets/files/1430/manaslu_circuit_trek.jpg",
    },

    {
      id: 8,
      title: "Upper Mustang Trek",
      location: "Nepal",
      duration: "14 Days",
      difficulty: "Intermediate",
      price: "$1,299",

      budget: "high",
      image:
        "https://www.nepalmountaintrekkers.com/wp-content/uploads/2021/03/upper-mustang-trek.jpg",
    },

    {
      id: 9,
      title: "Poon Hill Trek",
      location: "Nepal",
      duration: "5 Days",
      difficulty: "Beginner",
      price: "$1,299",

      budget: "low",
      image:
        "https://cdn.kimkim.com/files/a/content_articles/featured_photos/74dfce21abff80f14fd501956759a22cb0a4f87d/big-e0fba472b017e4dfc1cfda6e00d22ba8.jpg",
    },

    {
      id: 10,
      title: "Tilicho Lake Trek",
      location: "Nepal",
      duration: "10 Days",
      difficulty: "Intermediate",
      price: "$1,299",

      budget: "medium",
      image:
        "https://www.nepaltrekhub.com/wp-content/uploads/2020/12/tilicho-lake-trek.jpg",
    },

    {
      id: 11,
      title: "Rara Lake Trek",
      location: "Nepal",
      duration: "8 Days",
      difficulty: "Beginner",
      price: "$1,299",

      budget: "medium",
      image:
        "https://media.app.nepalguidetrekking.com/uploads/media/BlogImages/Rara-Lake-View.jpg",
    },

    {
      id: 12,
      title: "Makalu Base Camp Trek",
      location: "Nepal",
      duration: "16 Days",
      difficulty: "Advanced",
      price: "$1,299",

      budget: "high",
      image:
        "https://cdn.kimkim.com/files/a/content_articles/featured_photos/499bbc80ffd91eb0216d4a48c9bca9610aef20c9/big-9ea4c0d19a2f8566fe3b190af06bb823.jpg",
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">Manage Expeditions</h1>
        <Link
          href="/admin/addexpedition"
          className="px-4 py-2 bg-[#144736] text-white rounded"
        >
          Add Expedition
        </Link>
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
                    <Link
                      href={`#`}
                      className="px-3 py-1 border border-[#144736] text-[#144736] rounded text-sm"
                    >
                      Edit
                    </Link>
                    <button className="px-3 py-1 bg-red-100 text-red-800 rounded text-sm">
                      Delete
                    </button>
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
