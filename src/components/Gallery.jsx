import { GalleryItem } from "./GalleryItem";

const imagePath = (name) => `${import.meta.env.BASE_URL}images/${name}`;

const items = [
  {
    img: imagePath("img1.png"),
    title: "Today",
    date: new Date(2016, 7, 9),
    description: "Image upload",
    footerDate: new Date(2016, 3, 11),
    stats: { likes: 128, comments: 31, views: 67, downloads: 22 },
  },
  {
    img: imagePath("img2.png"),
    title: "Last Night",
    date: new Date(2016, 7, 7),
    description: "Summer vibes",
    footerDate: new Date(2016, 3, 12),
    stats: { likes: 94, comments: 14, views: 52, downloads: 16 },
  },
  {
    img: imagePath("img3.png"),
    title: "Morning",
    date: new Date(2016, 6, 29),
    description: "Coffee moment",
    footerDate: new Date(2016, 2, 22),
    stats: { likes: 210, comments: 48, views: 92, downloads: 30 },
  },
  {
    img: imagePath("img4.png"),
    title: "Work mode",
    date: new Date(2016, 8, 12),
    description: "Productivity",
    footerDate: new Date(2016, 4, 5),
    stats: { likes: 182, comments: 37, views: 79, downloads: 28 },
  },
  {
    img: imagePath("img5.png"),
    title: "Travel",
    date: new Date(2016, 5, 18),
    description: "New places",
    footerDate: new Date(2016, 1, 7),
    stats: { likes: 256, comments: 60, views: 121, downloads: 45 },
  },
  {
    img: imagePath("img6.png"),
    title: "Evening",
    date: new Date(2016, 7, 25),
    description: "City lights",
    footerDate: new Date(2016, 4, 24),
    stats: { likes: 172, comments: 22, views: 68, downloads: 21 },
  },
  {
    img: imagePath("img7.png"),
    title: "Friends",
    date: new Date(2016, 6, 13),
    description: "Weekend fun",
    footerDate: new Date(2016, 2, 14),
    stats: { likes: 199, comments: 27, views: 88, downloads: 34 },
  },
  {
    img: imagePath("img8.png"),
    title: "Design",
    date: new Date(2016, 8, 2),
    description: "Inspiration",
    footerDate: new Date(2016, 4, 1),
    stats: { likes: 143, comments: 19, views: 58, downloads: 18 },
  },
  {
    img: imagePath("img9.png"),
    title: "Nature",
    date: new Date(2016, 7, 1),
    description: "Green space",
    footerDate: new Date(2016, 1, 28),
    stats: { likes: 231, comments: 41, views: 99, downloads: 39 },
  },
];

export function Gallery({ view, dateFrom, dateTo }) {
  const filteredItems = items.filter((item) => {
    if (dateFrom && item.date < dateFrom) return false;
    if (dateTo && item.date > dateTo) return false;
    return true;
  });

  return (
    <div className="mt-6">
      {filteredItems.length === 0 ? (
        <div className="text-gray-500">
          No items found for the selected date range.
        </div>
      ) : (
        <>
          <div
            className={`${
              view === "grid"
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                : "flex flex-col gap-6"
            }`}
          >
            {filteredItems.map((item, i) => (
              <GalleryItem key={i} item={item} view={view} />
            ))}
          </div>

          <div className="flex justify-center pt-8 pb-10">
            <button
              type="button"
              className="min-w-[128px] cursor-pointer rounded-full border border-gray-400 px-8 py-2 text-xs font-semibold uppercase text-gray-500 transition hover:border-gray-600 hover:text-gray-700"
            >
              Load More
            </button>
          </div>
        </>
      )}
    </div>
  );
}
