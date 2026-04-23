import mongoose from "mongoose";

const siteContentSchema = new mongoose.Schema(
  {
    documentId: {
      type: String,
      required: true,
      unique: true,
      default: "site-content",
      trim: true,
    },
    brand: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    hero: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    about: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    footer: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
    academics: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    facilities: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    highlights: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    events: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
    testimonials: {
      type: [mongoose.Schema.Types.Mixed],
      default: [],
    },
  },
  { timestamps: true }
);

export const SiteContent = mongoose.model("SiteContent", siteContentSchema);
