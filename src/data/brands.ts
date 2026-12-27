// The nine brands inside the "Brand & Social Design" project, in page order.
// Images: public/img/brand/<slug>.webp is the poster, <slug>-1 to <slug>-4 are the photos.
export interface Brand {
  slug: string;
  name: string;
  place: string;
  line: string;
  text: string;
  lang?: string;
  note?: string;
}

export const brands: Brand[] = [
  { slug: 'lucy-boone', name: 'Lucy Boone Ice Cream', place: 'New Orleans', line: 'Small batch. Big deal.', text: 'The line is their own. I took it literally: each scoop is treated as the biggest event of the day, up to a cone as tall as the houses on the street.' },
  { slug: 'luxe-haven', name: 'Luxe Haven Real Estate', place: 'Dubai', line: 'Find your haven.', text: 'Property ads show the building. This one shows the haven: a key in the sand whose shadow is a palm tree.' },
  { slug: 'nola-cookie', name: 'NoLa Cookie Co.', place: 'New Orleans', line: 'Butter, baby.', text: 'New Orleans treats its musicians like royalty, so the cookies get the same: a brass horn, a stage, a parade.' },
  { slug: 'urban-boxer', name: 'Urban Boxer', place: 'Dubai', line: 'School is in.', text: 'The gym promises Uzbek coaches and the Soviet school of boxing, so every picture is a lesson. Black, white and one turquoise.' },
  { slug: 'aromawerk', name: 'Aromawerk', place: 'Bern', line: 'Schmeckt nach Schokolade. Ist Kaffee.', lang: 'de', text: 'The coffee bags look alike apart from the label. Each photo gives one coffee its one flavour and its own colour world, so you see the taste first.' },
  { slug: 'sequoia', name: 'Sequoia Consulting', place: 'Lugano', line: 'Put down roots.', text: 'One lake villa over one day, from first light to last swim. The sequoia from the logo stands next to the house in the poster.', note: 'The house is imagined, not a listing.' },
  { slug: 'oma', name: 'OMA', place: 'Dubai', line: 'Love hits different.', text: 'A Valentine poster in orange on orange. The chocolate runs off the cookie and pools into a heart.' },
  { slug: 'whiteside', name: 'Whiteside & Co', place: 'Zürich', line: 'Love, lit.', text: 'The Pink Rose candle rises from a porcelain rose, and its flame dots the i in the headline.' },
  { slug: 'little-porch', name: 'Little Porch Bakery', place: 'Ocala, Florida', line: 'Unforgettable.', text: 'Thick six-ounce cookies, stacked and shown like a wedding cake. Sky blue, navy and cream.' },
];
