import mongoose from "mongoose";
import { SiteContent } from "../models/SiteContent.js";

const SITE_CONTENT_DOCUMENT_ID = "site-content";
const CONTENT_KEYS = ["brand", "hero", "about", "footer"];
const LEGACY_COLLECTIONS = [
  "academicprograms",
  "facilities",
  "highlights",
  "events",
  "testimonials",
];

function stripDocumentMetadata(document) {
  if (!document) {
    return null;
  }

  const { _id, __v, createdAt, updatedAt, documentId, ...content } = document;
  return content;
}

export async function getSiteContentDocument() {
  const document = await SiteContent.findOne({
    documentId: SITE_CONTENT_DOCUMENT_ID,
  }).lean();

  if (document) {
    return stripDocumentMetadata(document);
  }

  return null;
}

export async function getSiteContentValue(key) {
  const document = await getSiteContentDocument();
  return document?.[key];
}

export async function upsertSiteContentDocument(content) {
  return SiteContent.findOneAndUpdate(
    { documentId: SITE_CONTENT_DOCUMENT_ID },
    {
      documentId: SITE_CONTENT_DOCUMENT_ID,
      ...content,
    },
    {
      upsert: true,
      new: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    }
  );
}

export async function cleanupLegacyContentCollections() {
  await SiteContent.deleteMany({ key: { $exists: true } });

  for (const name of LEGACY_COLLECTIONS) {
    try {
      await mongoose.connection.db.dropCollection(name);
    } catch (error) {
      if (error?.codeName !== "NamespaceNotFound" && error?.message !== "ns not found") {
        throw error;
      }
    }
  }
}

export function normalizeSiteContentSeed({
  siteContentSeed,
  academicProgramsSeed,
  facilitiesSeed,
  highlightsSeed,
  eventsSeed,
  testimonialsSeed,
}) {
  const keyedContent = siteContentSeed.reduce((acc, entry) => {
    acc[entry.key] = entry.value;
    return acc;
  }, {});

  for (const key of CONTENT_KEYS) {
    if (!keyedContent[key]) {
      keyedContent[key] = {};
    }
  }

  return {
    ...keyedContent,
    academics: academicProgramsSeed,
    facilities: facilitiesSeed,
    highlights: highlightsSeed,
    events: eventsSeed,
    testimonials: testimonialsSeed,
  };
}
