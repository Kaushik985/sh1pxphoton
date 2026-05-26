import { authTables } from "@convex-dev/auth/server";
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

const schema = defineSchema({
  ...authTables,
  registrations: defineTable({
    name: v.string(),
    email: v.string(),
    company: v.optional(v.string()),
    role: v.optional(v.string()),
    whatBuilding: v.optional(v.string()),
    confirmationSent: v.boolean(),
    registeredAt: v.number(),
  }).index("by_email", ["email"]),
});

export default schema;
