import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

// Regression checks for the access rules shipped by the security migration.
const migration = readFileSync(
  "drizzle/migrations/0000_restrict_selected_storage_reads_to_published_content.sql",
  "utf8",
);
const policies = migration.split("CREATE POLICY").slice(1);
const publicationCheck = readFileSync(
  "drizzle/migrations/0001_check_published_storage_without_private_role_lookups.sql",
  "utf8",
);

describe("stored image read access", () => {
  it("requires a matching published event for visitor access", () => {
    const eventPolicies = policies.filter((sql) => sql.includes("bucket_id = 'event-images'"));
    expect(eventPolicies).toHaveLength(2);
    for (const sql of eventPolicies) {
      expect(sql).toContain("e.published = true");
      expect(sql).toContain("e.image_url = storage.objects.name");
      expect(sql).toContain("EXISTS (");
    }
  });

  it("requires media linked to a published item for visitor access", () => {
    const galleryPolicies = policies.filter((sql) => sql.includes("bucket_id = 'gallery-assets'"));
    expect(galleryPolicies).toHaveLength(2);
    for (const sql of galleryPolicies) {
      expect(sql).toContain("JOIN public.items i ON i.id = m.item_id");
      expect(sql).toContain("m.storage_path = storage.objects.name AND i.published = true");
    }
  });

  it("keeps staff access separate from anonymous access", () => {
    const staffPolicies = policies.filter((sql) => sql.includes("TO authenticated"));
    const visitorPolicies = policies.filter((sql) => sql.includes("TO anon"));
    expect(staffPolicies).toHaveLength(2);
    expect(visitorPolicies).toHaveLength(2);
    for (const sql of staffPolicies) expect(sql).toContain("public.is_staff((SELECT auth.uid()))");
    for (const sql of visitorPolicies) expect(sql).not.toContain("public.is_staff");
  });

  it("checks only published references without exposing private role lookups", () => {
    expect(publicationCheck).toContain("e.published = true");
    expect(publicationCheck).toContain("m.storage_path = asset_path AND i.published = true");
    expect(publicationCheck).toContain("ELSE false");
    expect(publicationCheck).toContain("SET search_path = public");
    const anonymousPolicies = publicationCheck.split("ALTER POLICY").slice(1)
      .filter((sql) => !sql.includes("Staff or"));
    expect(anonymousPolicies).toHaveLength(2);
    for (const sql of anonymousPolicies) {
      expect(sql).toContain("public.storage_asset_is_published(bucket_id, name)");
      expect(sql).not.toContain("is_staff");
    }
  });
});