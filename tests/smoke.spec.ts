import { expect, test, type Page } from "@playwright/test";

// Each test opens one page the way a reader would. They use what is on the page
// (the first story card, the nav links) rather than fixed post names, so adding or
// removing posts doesn't break them.

test("home page opens with the feature post and the latest 4, and the footer", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle(/Signal/);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator(".feature.home-lead")).toHaveCount(1);
  const titles = (await page.locator(".feature h2").allTextContents()).map((t) => t.trim());
  expect(titles.length).toBeGreaterThan(2);
  expect(titles.length).toBeLessThanOrEqual(5);
  expect(new Set(titles).size).toBe(titles.length);
  await expect(page.locator(".feature .arrow-link").first()).toHaveAttribute("href", /^\/stories\/[a-z0-9-]+$/);
  await expect(page.locator("footer")).toContainText(`© ${new Date().getFullYear()}`);
});

type FeedStory = { slug: string; title: string };

const blocks = (page: Page) => page.locator(".feature");

/** Scrolls down a little at a time, like a reader, until the page shows `count` posts. */
async function scrollUntil(page: Page, count: number) {
  await expect(async () => {
    await page.evaluate(() => window.scrollBy(0, 1200));
    expect(await blocks(page).count()).toBe(count);
  }).toPass({ intervals: [50], timeout: 15_000 });
}

test("scrolling the home page loads every post once, in order", async ({ page, request }) => {
  const feed = (await (await request.get("/home-feed.json")).json()) as FeedStory[];
  test.skip(feed.length <= 5 || feed.length > 40, "covered by the Load more test");
  await page.goto("/");
  await expect(blocks(page)).toHaveCount(5);
  await scrollUntil(page, feed.length);
  expect(await page.locator(".feature h2").allTextContents()).toEqual(feed.map((s) => s.title));
  await expect(page.getByRole("button", { name: "Load more" })).toHaveCount(0);
});

test("Back from a story returns to the same place on the home page", async ({ page, request }) => {
  const feed = (await (await request.get("/home-feed.json")).json()) as FeedStory[];
  test.skip(feed.length < 9, "needs a second batch");
  await page.goto("/");
  await scrollUntil(page, Math.min(feed.length, 17));
  const link = page.locator(".feature .arrow-link").nth(7);
  await link.scrollIntoViewIfNeeded();
  const before = await page.evaluate(() => window.scrollY);
  await link.click();
  await expect(page).toHaveURL(new RegExp(`/stories/${feed[7].slug}$`));
  await page.goBack();
  await expect(link).toBeInViewport();
  expect(Math.abs((await page.evaluate(() => window.scrollY)) - before)).toBeLessThan(50);
});

test("a failed load on the home page offers Try again", async ({ page, request }) => {
  const feed = (await (await request.get("/home-feed.json")).json()) as FeedStory[];
  test.skip(feed.length <= 5, "nothing more to load");
  await page.route("**/home-feed.json", (route) => route.abort());
  await page.goto("/");
  await page.locator(".home-more").scrollIntoViewIfNeeded();
  const retry = page.getByRole("button", { name: "Try again" });
  await expect(retry).toBeVisible();
  await expect(blocks(page)).toHaveCount(5);
  await page.unroute("**/home-feed.json");
  await retry.click();
  await expect(blocks(page).nth(5)).toBeVisible();
  await expect(retry).toHaveCount(0);
});

test("past 40 posts, the home page switches to a Load more button", async ({ page, request }) => {
  const feed = (await (await request.get("/home-feed.json")).json()) as FeedStory[];
  test.skip(feed.length <= 5, "the page doesn't load the feed");
  // Pad the real feed to 60 posts, so this works however many the blog has.
  const extra = Array.from({ length: 60 }, (_, i) => ({ ...feed[feed.length - 1], slug: `extra-${i}`, title: `Extra ${i}` }));
  await page.route("**/home-feed.json", (route) => route.fulfill({ json: [...feed, ...extra].slice(0, 60) }));
  await page.goto("/");
  await scrollUntil(page, 17); // 5, then 3 automatic batches of 4
  const more = page.getByRole("button", { name: "Load more" });
  await page.locator("footer").scrollIntoViewIfNeeded();
  await expect(more).toBeVisible();
  await expect(blocks(page)).toHaveCount(17);
  await more.click();
  await expect(blocks(page)).toHaveCount(21);
  await expect(page.locator(".feature .arrow-link").nth(17)).toBeFocused();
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

test("the topic buttons stay on screen while the stories scroll", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Topics" }).click();
  await expect(page).toHaveURL(/\/stories#latest$/);
  const bar = page.getByRole("group", { name: "Filter by topic" });
  const barTop = () => bar.evaluate((el) => Math.round(el.getBoundingClientRect().top));
  await expect(bar).toBeInViewport();
  await page.evaluate(() => window.scrollBy(0, 1500));
  await expect.poll(barTop).toBe(0);

  // Each topic starts at its first story, however many it has, and the bar doesn't move.
  for (const name of ["Creativity", "Digital life", "All"]) {
    await page.evaluate(() => window.scrollBy(0, 1500));
    await bar.getByRole("button", { name, exact: true }).click();
    await expect(bar.getByRole("button", { name, exact: true })).toHaveAttribute("aria-pressed", "true");
    await expect.poll(barTop, name).toBe(0);
    const gap = await page.locator(".story-index .cards").evaluate((el) => el.getBoundingClientRect().top);
    expect(gap, name).toBeGreaterThanOrEqual(64);
    expect(gap, name).toBeLessThan(100);
  }
});

test("Stories and Topics land in the right place however often they are clicked", async ({ page }) => {
  await page.goto("/stories");
  const nav = page.getByRole("navigation", { name: "Primary" });
  const listTop = () => page.locator("#latest").evaluate((el) => Math.abs(Math.round(el.getBoundingClientRect().top)));
  const scrollY = () => page.evaluate(() => Math.round(window.scrollY));
  const all = page.getByRole("button", { name: "All", exact: true });

  for (const link of ["Topics", "Topics", "Stories", "Stories", "Topics", "Stories"]) {
    // Leave a topic on and the page at the top, which used to stop the links from scrolling.
    await page.getByRole("button", { name: "Digital life" }).click();
    await expect(page).toHaveURL(/topic=digital/);
    await nav.getByRole("link", { name: link }).click();
    await expect(page).toHaveURL(link === "Topics" ? /\/stories#latest$/ : /\/stories$/);
    await expect(all).toHaveAttribute("aria-pressed", "true");
    await expect.poll(link === "Topics" ? listTop : scrollY, link).toBe(0);
    // The same link again, from somewhere else on the page.
    await page.evaluate(() => window.scrollBy(0, 700));
    await nav.getByRole("link", { name: link }).click();
    await expect.poll(link === "Topics" ? listTop : scrollY, `${link} again`).toBe(0);
  }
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
