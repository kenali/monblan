export function GalleryItem({ item, view }) {
  const publishedDate = item.date.toLocaleDateString("en-GB");
  const footerDate = item.footerDate.toLocaleDateString("en-GB");

  if (view === "grid") {
    return (
      <div>
        <img
          src={item.img}
          className="w-full h-40 object-cover rounded"
          alt={item.title}
        />

        <div className="mt-3">
          <p className="font-semibold">{item.title}</p>
          <p className="text-sm text-gray-600">{publishedDate}</p>

          <div className="flex gap-4 text-sm mt-2">
            <span>❤️ {item.stats.likes}</span>
            <span>💬 {item.stats.comments}</span>
            <span>👁 {item.stats.views}</span>
            <span>⬇ {item.stats.downloads}</span>
          </div>

          <p className="text-sm text-gray-600 mt-1">{item.description}</p>
          <p className="text-xs text-gray-500">{footerDate}</p>
        </div>
      </div>
    );
  }

  // ---------------- LIST VIEW ----------------
  return (
    <div className="flex gap-6 items-center">
      <img
        src={item.img}
        className="w-28 h-28 object-cover rounded"
        alt={item.title}
      />

      <div className="flex justify-between flex-1">
        <div>
          <p className="font-semibold">{item.title}</p>
          <div className="flex gap-4 text-sm mt-2 text-gray-700">
            <span className="flex items-center gap-1">
              ❤️ {item.stats.likes}
            </span>
            <span className="flex items-center gap-1">
              💬 {item.stats.comments}
            </span>
          </div>
        </div>

        <div>
          <p className="font-semibold">{publishedDate}</p>
          <div className="flex gap-4 text-sm mt-2 text-gray-700">
            <span className="flex items-center gap-1">
              👁 {item.stats.views}
            </span>
            <span className="flex items-center gap-1">
              ⬇ {item.stats.downloads}
            </span>
          </div>
        </div>

        <div className="text-right">
          <p className="font-semibold">{item.description}</p>
          <p className="text-sm text-gray-500 mt-2">{footerDate}</p>
        </div>
      </div>
    </div>
  );
}
