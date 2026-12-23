import test from "node:test";
import assert from "node:assert/strict";
import { site } from "../src/content/site.mjs";
import {
  ABOUT_DATA,
  BLOG_CLUSTERS,
  BLOG_POST_TEMPLATES,
  BLOG_POST_TYPES,
  CALIFORNIA_CITIES,
  CONTACT_DATA,
  FULLSCREEN_FIX_AUDIT,
  HOME_DATA,
  PAGE_TABS,
  VIEWPORT_MODES,
} from "../src/content/pages.mjs";

test("all 7 Koray page types and 4 centered viewport modes are defined", () => {
  assert.equal(PAGE_TABS.length, 7);
  assert.deepEqual(
    PAGE_TABS.map((t) => t.id),
    ["home", "state", "city", "blog", "blog-post", "about", "contact"]
  );
  assert.equal(VIEWPORT_MODES.length, 4);
  for (const tab of PAGE_TABS) {
    assert.ok(tab.liveUrl.startsWith("https://www.pandahub.com/"), `Missing live URL for ${tab.id}`);
  }
});

test("all 7 interactive Blog Post ATF templates from Koray's Artifact are present", () => {
  assert.equal(BLOG_POST_TYPES.length, 7);
  for (const item of BLOG_POST_TYPES) {
    assert.ok(BLOG_POST_TEMPLATES[item.id], `Missing template data for ${item.id}`);
  }
});

test("footer preserves exact 25 official pandahub.com links and zero Cyril AI branding", () => {
  const totalLinks = site.footerColumns.reduce((sum, c) => sum + c.links.length, 0);
  assert.equal(totalLinks, 25);
  assert.equal(site.socialLinks.length, 6);
  const serialized = JSON.stringify(site);
  assert.equal(/cyril ai/i.test(serialized), false);
});

test("zero em-dashes or en-dashes exist anywhere in UI copy or data", () => {
  const bundle = JSON.stringify({
    PAGE_TABS,
    FULLSCREEN_FIX_AUDIT,
    HOME_DATA,
    CALIFORNIA_CITIES,
    BLOG_CLUSTERS,
    BLOG_POST_TYPES,
    BLOG_POST_TEMPLATES,
    ABOUT_DATA,
    CONTACT_DATA,
  });
  assert.equal(/[—–]/.test(bundle), false, "Found forbidden em-dash or en-dash in content");
});
