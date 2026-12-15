import editionFile from "../../content/edition.json" with { type: "json" };
import { editionSchema } from "./schema.ts";

/** The homepage headline. The owner sets `lead` in content/edition.json. */
export const edition = editionSchema.parse(editionFile);
