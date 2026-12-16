export type TopArtist = {
  name: string;
  playcount: number;
  url: string;
};

// Last.fm requires a Pro subscription for read endpoints (error 33),
// so the listening section uses a static list for now.
const TOP_ARTISTS: TopArtist[] = [
  { name: "Burial", playcount: 0, url: "" },
  { name: "Aphex Twin", playcount: 0, url: "" },
  { name: "Boards of Canada", playcount: 0, url: "" },
  { name: "Morgan Wright", playcount: 0, url: "" },
  { name: "DjRUM", playcount: 0, url: "" },
];

export async function getTopArtists(limit = 5): Promise<TopArtist[]> {
  return TOP_ARTISTS.slice(0, limit);
}
