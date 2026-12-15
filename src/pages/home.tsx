import { Edition } from "../components/edition.tsx";
import { getVisibleStories } from "../lib/catalog.ts";

export function HomePage() {
  return <Edition stories={getVisibleStories()} mode="home" />;
}
