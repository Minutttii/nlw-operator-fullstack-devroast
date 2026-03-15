import {
  boolean,
  decimal,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

// ENUMS
export const languageEnum = pgEnum("language", [
  "typescript",
  "javascript",
  "python",
  "php",
  "rust",
  "go",
  "java",
  "cpp",
  "csharp",
  "c",
  "dart",
  "kotlin",
  "ruby",
  "swift",
  "sql",
  "bash",
  "yaml",
  "html",
  "css",
]);

export const severityEnum = pgEnum("severity", ["critical", "warning", "good"]);

// TABLES
export const snippets = pgTable("snippets", {
  id: uuid().primaryKey().defaultRandom(),
  code: text().notNull(),
  language: languageEnum().notNull(),
  roastMode: boolean().notNull().default(false),
  createdAt: timestamp().notNull().defaultNow(),
});

export const roasts = pgTable("roasts", {
  id: uuid().primaryKey().defaultRandom(),
  snippetId: uuid()
    .notNull()
    .references(() => snippets.id, { onDelete: "cascade" })
    .unique(),
  score: decimal({ precision: 3, scale: 1 }).notNull(),
  verdict: text().notNull(),
  createdAt: timestamp().notNull().defaultNow(),
});

export const roastDetails = pgTable("roast_details", {
  id: uuid().primaryKey().defaultRandom(),
  roastId: uuid()
    .notNull()
    .references(() => roasts.id, { onDelete: "cascade" }),
  title: varchar({ length: 255 }).notNull(),
  description: text().notNull(),
  severity: severityEnum().notNull(),
  lineNumber: integer(),
});
