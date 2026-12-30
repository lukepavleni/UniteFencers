import { SitePhoto } from "~/components/site-photo";
import type { photos } from "~/lib/site-photos";
import styles from "./sidebar-art.module.css";

type SidebarPhoto = keyof typeof photos;

// Use stable artwork for each section so it stays put during filtering.
export const sections = [
  { path: "/", first: "fencing", second: "sharing" },
  { path: "/explore", first: "sharing", second: "seedling" },
  { path: "/trips", first: "wing", second: "foil" },
  { path: "/service-hours", first: "seedling", second: "team" },
  { path: "/mission", first: "team", second: "sharing" },
  { path: "/about-luke", first: "foil", second: "team" },
] as const satisfies ReadonlyArray<{ path: string; first: SidebarPhoto; second: SidebarPhoto }>;

export function SidebarPhotoPrint({ photo }: { photo: SidebarPhoto }) {
  return (
    <div className={styles.print} aria-hidden>
      <SitePhoto
        key={photo}
        photo={photo}
        sizes="320px"
        className={photo === "fencing"
          ? "absolute -inset-x-12 inset-y-0 opacity-45 mix-blend-multiply grayscale dark:mix-blend-screen dark:opacity-25"
          : "absolute inset-0 opacity-40 mix-blend-multiply grayscale dark:mix-blend-screen dark:opacity-25"}
      />
    </div>
  );
}

export function SidebarArt({ pathname }: { pathname: string }) {
  const section = sections.find(({ path }) =>
    pathname === path || (path !== "/" && pathname.startsWith(path + "/"))
  );
  if (!section) return null;

  return (
    <div aria-hidden className={styles.rail}>
      <SidebarPhotoPrint photo={section.first} />
      <SidebarPhotoPrint photo={section.second} />
    </div>
  );
}
