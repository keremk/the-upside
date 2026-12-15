import { useParams } from "react-router";
import { Edition } from "../components/edition.tsx";
import { getVisibleStories } from "../lib/catalog.ts";
import { isCategory } from "../../site.config.ts";
import { NotFoundPage } from "./not-found.tsx";

export function FieldPage() {
  const { category } = useParams();
  if (!category || !isCategory(category)) return <NotFoundPage />;
  return <Edition stories={getVisibleStories()} active={category} mode="field" />;
}
