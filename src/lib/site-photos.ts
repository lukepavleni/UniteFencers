// Unsplash originals and photographers, in display order.
export const photos = {
  // Joel Muniz — https://unsplash.com/photos/qvzjG2pF4bE
  volunteering: "https://images.unsplash.com/photo-1593113616828-6f22bca04804?w=1800&q=85",
  // CHUTTERSNAP — https://unsplash.com/photos/aO1eyz4iTkU
  fencing: "https://images.unsplash.com/photo-1487491491904-a48f73cd4078?w=1200&q=85",
  // Bailley Schmidt — https://unsplash.com/photos/-A35N5vyq7Y
  oklahoma: "https://images.unsplash.com/photo-1662941401208-0b1c112f5e01?w=1200&q=85",
  // Rafik Wahba — https://unsplash.com/photos/p5Mc4pIGxMk
  cincinnati: "https://images.unsplash.com/photo-1788992267521-6e0d78ac31f3?w=1200&q=85",
  // https://unsplash.com/photos/y3ZY6qFln_g
  donations: "https://images.unsplash.com/photo-1593113646773-028c64a8f1b8?w=900&q=82",
  // https://unsplash.com/photos/eL92sUzd53I
  service: "https://images.unsplash.com/photo-1755599629285-91cc09a185c7?w=1600&q=82",
  // https://unsplash.com/photos/pxybw_7H9Gg
  tools: "https://images.unsplash.com/photo-1683115099119-1af60e697f9a?w=900&q=82",
  // https://unsplash.com/photos/Ff3bnyiZaHI
  produce: "https://images.unsplash.com/photo-1768751947488-a6d0b8fe9f90?w=900&q=82",
  // https://unsplash.com/photos/7DbjzH8L6gU
  meals: "https://images.unsplash.com/photo-1694743070224-5040e9b23725?w=900&q=82",
  // https://unsplash.com/photos/JGtPrdnMgQc
  clothing: "https://images.unsplash.com/photo-1637228393246-c38a4b3d2011?w=900&q=82",
  // https://unsplash.com/photos/If5vloAJSBQ
  warehouse: "https://images.unsplash.com/photo-1685483749753-0dab7e144794?w=900&q=82",
  // https://unsplash.com/photos/DVOBjXpToN0
  travel: "https://images.unsplash.com/photo-1766955121786-b7259e29e69c?w=1600&q=82",
  // https://unsplash.com/photos/ogM9EkNoAfM
  support: "https://images.unsplash.com/photo-1587455209647-41161570e9d9?w=900&q=82",
} as const;

export function cityPhoto(city?: string) {
  if (city === "Oklahoma City, OK") return "oklahoma";
  if (city === "Cincinnati, OH") return "cincinnati";
}
