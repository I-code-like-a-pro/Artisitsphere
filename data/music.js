export const albums = [
  {
    slug: "worship-archives-vol-1",
    title: "Worship Archives Vol. 1",
    year: "2024",
    cover: "/demo/cover-1.jpg",
    description:
      "A reverent collection of worship-focused songs. (Prototype demo content)",
    tracks: [
      { title: "Song of Thanksgiving", src: "/demo/sample-1.mp3", duration: "3:12" },
      { title: "Grace & Light", src: "/demo/sample-2.mp3", duration: "2:48" },
      { title: "Holy Devotion", src: "/demo/sample-3.mp3", duration: "3:35" },
    ],
  },
  {
    slug: "spirit-and-truth",
    title: "Spirit & Truth",
    year: "2023",
    cover: "/demo/cover-2.jpg",
    description:
      "Modern worship sound with traditional reverence. (Prototype demo content)",
    tracks: [
      { title: "Spirit & Truth", src: "/demo/sample-2.mp3", duration: "2:48" },
      { title: "Ever Present", src: "/demo/sample-1.mp3", duration: "3:12" },
    ],
  },
  {
    slug: "the-home-of-music",
    title: "The Home of Music",
    year: "2022",
    cover: "/demo/cover-3.jpg",
    description:
      "A tribute collection celebrating BCS heritage. (Prototype demo content)",
    tracks: [
      { title: "Heritage Hymn", src: "/demo/sample-3.mp3", duration: "3:35" },
    ],
  },
];

export function getAlbum(slug) {
  return albums.find((a) => a.slug === slug);
}
