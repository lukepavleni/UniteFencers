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
  // https://unsplash.com/photos/DVOBjXpToN0
  travel: "https://images.unsplash.com/photo-1766955121786-b7259e29e69c?w=1600&q=82",
} as const;

export function cityPhoto(city?: string) {
  if (city === "Oklahoma City, OK") return "oklahoma";
  if (city === "Cincinnati, OH") return "cincinnati";
}
