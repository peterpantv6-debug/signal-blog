import { expect, test } from "@playwright/test";

// Each test opens one page the way a reader would. They use what is on the page
// (the first story card, the nav links) rather than fixed post names, so adding or
// removing posts doesn't break them.

test("home page leads with the newest post, then the featured stories and the footer", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/Signal/);
  await expect(page.locator("h1").first()).toBeVisible();
  await expect(page.locator(".hero .eyebrow")).toContainText("FEATURED ESSAY");
  await expect(page.locator(".hero h1 a")).toHaveAttribute("href", /^\/stories\/[a-z0-9-]+$/);
  // The newest post leads the page once, so the blocks below it show other posts.
  const lead = (await page.locator(".hero h1").textContent())?.trim();
  for (const title of await page.locator(".feature h2").allTextContents()) expect(title.trim()).not.toBe(lead);
  await expect(page.locator("footer")).toContainText(`© ${new Date().getFullYear()}`);
});

test("stories page lists posts and the topic filter is linkable", async ({ page }) => {
  await page.goto("/stories");
  await expect(page).toHaveTitle("All stories — Signal");
  const cards = page.locator(".latest .card");
  const total = await cards.count();
  expect(total).toBeGreaterThan(0);

  await page.getByRole("button", { name: "Artificial intelligence" }).click();
  await expect(page).toHaveURL(/[?&]topic=ai/);
  await expect(page.getByRole("button", { name: "Artificial intelligence" })).toHaveAttribute("aria-pressed", "true");
  expect(await cards.count()).toBeLessThanOrEqual(total);

  await page.goto("/stories?topic=ai");
  await expect(page.getByRole("button", { name: "Artificial intelligence" })).toHaveAttribute("aria-pressed", "true");
});

test("a story opens from its card with its own content", async ({ page }) => {
  await page.goto("/stories");
  const firstTitle = page.locator(".latest .card h3 a").first();
  const title = (await firstTitle.textContent())?.trim() ?? "";
  await firstTitle.click();
  await expect(page).toHaveURL(/\/stories\/[a-z0-9-]+$/);
  await expect(page.locator("h1")).toHaveText(title);
  await expect(page.locator(".prose .lede")).toBeVisible();
  await expect(page.locator(".meta")).toContainText("MIN READ");
  await expect(page.locator(".share")).toContainText("Copy link");
  await expect(page.locator(".related .card").first()).toBeVisible();
  await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
});

test("an unknown address shows the site's 404 page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "This page is off the grid." })).toBeVisible();
  await expect(page.getByRole("link", { name: /Browse all stories/ })).toBeVisible();
});

test("a missing story is a 404 too", async ({ page }) => {
  const response = await page.goto("/stories/no-such-story");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "This page is off the grid." })).toBeVisible();
});

test("nothing scrolls sideways on a phone-sized screen", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 });
  // Include one story, picked from the list so the test doesn't name a post.
  await page.goto("/stories");
  const story = await page.locator(".latest .card h3 a").first().getAttribute("href");
  for (const path of ["/", "/stories", story ?? "/", "/this-page-does-not-exist"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});

test("the RSS feed lists published posts and every page points to it", async ({ page, request }) => {
  const response = await request.get("/feed.xml");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/rss+xml");
  const xml = await response.text();
  expect(xml).toContain('<rss version="2.0"');
  expect(xml).toContain("<item>");
  expect(xml).toMatch(/<link>[^<]*\/stories\/[a-z0-9-]+<\/link>/);

  await page.goto("/stories");
  await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute("href", /\/feed\.xml$/);
});

test("search finds a story by a word from its title", async ({ page }) => {
  await page.goto("/stories");
  const title = (await page.locator(".latest .card h3 a").first().textContent())?.trim() ?? "";
  // The longest word of the first story's title, so the search has something specific to find.
  const word = title.split(/[^A-Za-z]+/).sort((a, b) => b.length - a.length)[0];

  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Search" }).click();
  await expect(page).toHaveURL(/\/search$/);
  await page.getByLabel("Search stories").fill(word);
  await expect(page).toHaveURL(new RegExp(`[?&]q=${word}`));
  await expect(page.locator(".latest .card h3 a", { hasText: title })).toBeVisible();

  // A linked search shows its results straight away; nonsense finds nothing.
  await page.goto("/search?q=zzqxv");
  await expect(page.getByText("No stories match that yet.")).toBeVisible();
});

test("a topic page lists only stories on that topic", async ({ page }) => {
  const response = await page.goto("/topics/ai");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Artificial intelligence — Signal");
  const topics = page.getByRole("navigation", { name: "Topics" });
  await expect(topics.getByRole("link", { name: "Artificial intelligence", exact: true })).toHaveAttribute("aria-current", "page");
  const cards = page.locator(".latest .card");
  expect(await cards.count()).toBeGreaterThan(0);

  // The topic on an article links back to its topic page.
  await cards.first().locator("h3 a").click();
  await page.locator(".article-head .eyebrow a").click();
  await expect(page).toHaveURL(/\/topics\/ai$/);

  const missing = await page.goto("/topics/not-a-topic");
  expect(missing?.status()).toBe(404);
});
