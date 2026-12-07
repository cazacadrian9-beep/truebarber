const modules = import.meta.glob(
  "../assets/clients-highlights/*.{jpg,jpeg,png,mp4,webm}",
  {
    eager: true,
    as: "url",
  }
) as Record<string, string>;

export type ClientStory = {
  id: string;
  src: string;
  type: "image" | "video";
};

function sortKey(path: string) {
  const name = path.split("/").pop() || "";
  const n = parseInt(name, 10);
  return Number.isFinite(n) ? n : 9999;
}

export const clientsStories: ClientStory[] = Object.entries(modules)
  .map(([path, src]) => {
    const file = path.split("/").pop() || path;
    const isVideo = /\.(mp4|webm)$/i.test(file);
    return {
      id: file.replace(/\.[^.]+$/, ""),
      src,
      type: (isVideo ? "video" : "image") as "image" | "video",
      _sort: sortKey(path),
    };
  })
  .sort((a, b) => a._sort - b._sort)
  .map(({ id, src, type }) => ({ id, src, type }));

export const CLIENTS_HIGHLIGHT_URL =
  "https://www.instagram.com/stories/highlights/17956691876590637/";
