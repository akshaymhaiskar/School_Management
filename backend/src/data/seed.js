import { connectDatabase } from "../config/db.js";
import {
  academicProgramsSeed,
  eventsSeed,
  facilitiesSeed,
  highlightsSeed,
  siteContentSeed,
  testimonialsSeed,
} from "../services/seedData.js";
import {
  cleanupLegacyContentCollections,
  normalizeSiteContentSeed,
  upsertSiteContentDocument,
} from "../services/contentStore.js";

async function seed() {
  await connectDatabase();

  const contentDocument = normalizeSiteContentSeed({
    siteContentSeed,
    academicProgramsSeed,
    facilitiesSeed,
    highlightsSeed,
    eventsSeed,
    testimonialsSeed,
  });

  await upsertSiteContentDocument(contentDocument);
  await cleanupLegacyContentCollections();

  console.log("Database seeded successfully.");
  process.exit(0);
}

seed().catch((error) => {
  console.error("Seeding failed", error);
  process.exit(1);
});
