import { readFile } from "node:fs/promises";
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { research } from "../../data/research";
import { battles, campaigns, wars } from "../../data/catalog";
import { scenarios } from "../../data/learning";
import { collectionBattles, collections } from "../../data/collections";
import commanders from "../../data/commanders.json" with { type: "json" };
import { filterBattles } from "../../lib/logic";
import media from "../../data/media.json" with { type: "json" };
const searchLinks = { wars, campaigns, commanders, collections };
// Scroll-revealed sections stay transparent until seen, and axe skips
// transparent text. Scroll through the page so every section is audited.
// The pass repeats because hydration can finish after an early pass, at which
// point sections below the top are (correctly) hidden until scrolled to again.
async function revealAll(page: Page) {
  await expect(async () => {
    await page.evaluate(async () => {
      for (let y = 0; y <= document.body.scrollHeight; y += 400) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((r) => setTimeout(r, 80));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    for (const block of await page.locator(".home-content > div").all())
      await expect(block).toHaveCSS("opacity", "1", { timeout: 1500 });
  }).toPass({ timeout: 20000 });
}
test("homepage navigation, featured study and hero actions", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Command",
  );
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Explore Battles", exact: true })
    .click();
  await expect(page).toHaveURL(/\/battles\/$/);
  await page.goto("/");
  await page
    .getByRole("link", { name: "Enter the Academy", exact: true })
    .click();
  await expect(page).toHaveURL(/\/academy\/$/);
  await page.goto("/");
  await page.getByRole("link", { name: "Explore the Waterloo study" }).click();
  await expect(
    page.getByRole("heading", { name: "Waterloo", exact: true, level: 1 }),
  ).toBeVisible();
});
test("battle search and combined filters", async ({ page }) => {
  await page.goto("/battles");
  await expect(page.getByRole("status")).toHaveText(
    `${battles.length} engagements`,
  );
  await page.getByRole("textbox", { name: "Search battles" }).fill("Waterloo");
  // Waterloo itself, and Ligny through the Waterloo campaign.
  await expect(page.getByRole("status")).toHaveText(
    `${filterBattles(battles, { q: "Waterloo" }, searchLinks).length} engagements`,
  );
  await page.getByRole("link", { name: /Time, terrain & coalition/ }).click();
  await expect(page).toHaveURL(/waterloo\/$/);
  await page.goto("/battles");
  await page
    .getByLabel("Historical era", { exact: true })
    .selectOption("world-wars");
  await page.getByLabel("Region", { exact: true }).selectOption("Pacific");
  await expect(page.getByRole("status")).toHaveText(
    `${filterBattles(battles, { era: "world-wars", region: "Pacific" }).length} engagements`,
  );
  await expect(
    page.getByRole("heading", { name: "Midway", exact: true }),
  ).toBeVisible();
  await page.getByLabel("Search battles").fill("absent");
  await expect(
    page.getByRole("heading", { name: "No records match" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page.getByRole("status")).toHaveText(
    `${battles.length} engagements`,
  );
});
test("catalog filters live in the URL and survive a reload", async ({
  page,
}) => {
  const napoleon = commanders.find((x) => x.slug === "napoleon-bonaparte")!;
  const expected = battles.filter(
    (b) => b.warId === "napoleonic" && napoleon.battleSlugs.includes(b.slug),
  );
  await page.goto("/battles");
  await page.getByLabel("War", { exact: true }).selectOption("napoleonic");
  await page
    .getByLabel("Commander", { exact: true })
    .selectOption("napoleon-bonaparte");
  await expect(page).toHaveURL(
    /\?war=napoleonic&commander=napoleon-bonaparte$/,
  );
  await expect(page.getByRole("status")).toHaveText(
    `${expected.length} engagements`,
  );
  await page.reload();
  await expect(page.getByLabel("War", { exact: true })).toHaveValue(
    "napoleonic",
  );
  await expect(page.getByRole("status")).toHaveText(
    `${expected.length} engagements`,
  );
  await page.getByLabel("Sort engagements").selectOption("date-desc");
  await expect(page.locator(".battle-grid h3").first()).toHaveText(
    expected[expected.length - 1].name,
  );
  // Choosing a campaign of another war moves the war filter with it.
  await page
    .getByLabel("War", { exact: true })
    .selectOption("french-revolutionary");
  await page
    .getByLabel("Campaign", { exact: true })
    .selectOption("egyptian-and-syrian-campaign");
  await expect(page).toHaveURL(
    /war=french-revolutionary&campaign=egyptian-and-syrian-campaign/,
  );
  await page.getByRole("button", { name: "Clear filters" }).click();
  await expect(page).toHaveURL(/\/battles\/$/);
  await expect(page.getByRole("status")).toHaveText(
    `${battles.length} engagements`,
  );
});
test("a shared list link opens the filtered table", async ({ page }) => {
  await page.goto("/battles?war=ww1&campaign=macedonian-front&view=list");
  const rows = battles.filter((b) => b.campaignId === "macedonian-front");
  await expect(page.locator(".battle-table tbody tr")).toHaveCount(rows.length);
  await expect(page.getByRole("button", { name: "List view" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page
    .locator(".battle-table")
    .getByRole("link", { name: rows[0].name })
    .click();
  await expect(page).toHaveURL(new RegExp(`/battles/${rows[0].slug}/$`));
});
test("war and commander pages open the filtered catalog", async ({ page }) => {
  await page.goto("/wars/punic");
  await page.getByRole("link", { name: /Browse in the catalog/ }).click();
  await expect(page).toHaveURL(/\/battles\/\?war=punic$/);
  await expect(page.getByRole("status")).toHaveText(
    `${battles.filter((b) => b.warId === "punic").length} engagements`,
  );
  await page.goto("/commanders/mikhail-kutuzov");
  await page.getByRole("link", { name: /Browse in the catalog/ }).click();
  const kutuzov = commanders.find((x) => x.slug === "mikhail-kutuzov")!;
  await expect(page.getByRole("status")).toHaveText(
    `${battles.filter((b) => kutuzov.battleSlugs.includes(b.slug)).length} engagements`,
  );
});
test("battle detail related commander and proper not-found", async ({
  page,
}) => {
  await page.goto("/battles/waterloo");
  await page
    .locator(".study-aside")
    .getByRole("link", { name: "Napoleon Bonaparte" })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Napoleon Bonaparte",
  );
  await expect(
    page
      .locator(".engagement-timeline")
      .getByRole("link", { name: "Waterloo", exact: true }),
  ).toBeVisible();
  const response = await page.goto("/battles/not-a-real-battle");
  await expect(
    page.getByRole("heading", { name: "This record isn’t in the archive." }),
  ).toBeVisible();
  expect(response?.status()).toBe(404);
});
test("timeline selection, playback, zoom and accessible alternative", async ({
  page,
}) => {
  await page.goto("/battles/waterloo");
  const phases = page
    .getByRole("group", { name: "Select battle phase" })
    .getByRole("button");
  await expect(phases).toHaveCount(4);
  await phases.nth(2).click();
  await expect(phases.nth(2)).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".phase-info .eyebrow")).toContainText("03");
  await page.getByRole("button", { name: "Zoom in", exact: true }).click();
  await page.getByRole("group", { name: /Battle diagram/ }).focus();
  await page.keyboard.press("ArrowRight");
  await page.getByRole("button", { name: "Reset map view" }).click();
  await page.getByRole("button", { name: "Phase 3 event" }).click();
  await expect(page.locator(".event-popup")).toBeVisible();
  await page.getByRole("button", { name: "Reset timeline" }).click();
  await page.getByRole("button", { name: "Play timeline" }).click();
  await expect(phases.nth(1)).toHaveAttribute("aria-pressed", "true", {
    timeout: 7000,
  });
  await page.getByRole("button", { name: "Pause timeline" }).click();
  await page.getByText("Read the complete accessible timeline").click();
  await expect(page.locator(".text-timeline li")).toHaveCount(4);
});
test("a sourced battle diagram switches between disputed reconstructions", async ({
  page,
}) => {
  await page.goto("/battles/cannae");
  await expect(
    page.getByText("Diagram after the sources below · not a survey"),
  ).toBeVisible();
  const first = page.getByRole("button", { name: "Dodge's first theory" });
  const second = page.getByRole("button", { name: "Dodge's second theory" });
  await expect(first).toHaveAttribute("aria-pressed", "true");
  await second.click();
  await expect(second).toHaveAttribute("aria-pressed", "true");
  await expect(first).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".diagram-dispute")).toContainText("Arnold");
  await page.getByText("How this diagram was drawn").click();
  await expect(
    page.locator('.diagram-sources a[href*="hannibalhistoryo02dodg"]'),
  ).toBeVisible();
  // A battle without a diagram keeps the conceptual schematic.
  await page.goto("/battles/adrianople");
  await expect(
    page.getByRole("group", { name: /Battle schematic/ }),
  ).toBeVisible();
});
test("every detailed study has a functional timeline", async ({ page }) => {
  // One page visit per study (127 and growing) outlasts the default timeout;
  // WebKit needs about two seconds per study when two workers run.
  test.setTimeout(research.length * 4_000);
  for (const { slug, phases } of research) {
    await page.goto(`/battles/${slug}`);
    const buttons = page
      .getByRole("group", { name: "Select battle phase" })
      .getByRole("button");
    await expect(buttons).toHaveCount(phases.length);
    await buttons.last().click();
    await expect(page.locator(".phase-info .eyebrow")).toContainText(
      String(phases.length).padStart(2, "0"),
    );
    await expect(page.locator(".analysis-section")).toHaveCount(14);
  }
});
test("atlas works without external network services", async ({ page }) => {
  await page.route("https://**/*", (r) => r.abort());
  await page.goto("/atlas");
  await expect(
    page.getByRole("group", {
      name: "World map of approximate engagement locations",
    }),
  ).toBeVisible();
  await page.getByLabel("Atlas era").selectOption("ancient");
  await page.getByLabel("Atlas region").selectOption("italy");
  await page.getByRole("button", { name: "Show Cannae", exact: true }).click();
  await expect(page.locator(".atlas-selection h2")).toHaveText("Cannae");
  await page.getByRole("button", { name: "Zoom atlas in" }).click();
  await page.getByRole("link", { name: "Explore engagement" }).click();
  await expect(page).toHaveURL(/cannae\/$/);
});
for (const width of [1280, 375])
  test(`atlas separates dense areas at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/atlas");
    const selection = page.locator(".atlas-selection h2");
    // Nearby Serbian Front markers share a numbered group until zoomed into.
    await page.getByLabel("Atlas region").selectOption("balkans");
    // On a phone the group may need a second tap: zoom, then spread.
    const cer = page.getByRole("button", {
      name: "Show Battle of Cer",
      exact: true,
    });
    const group = page.getByRole("button", {
      name: /^(Zoom to|Spread) \d+ engagements: .*Battle of Cer/,
    });
    for (let i = 0; i < 3 && !(await cer.count()); i++) await group.click();
    await cer.click();
    await expect(selection).toHaveText("Battle of Cer");
    // Cynoscephalae and Pharsalus never separate, so the group spreads.
    await page.goto("/atlas?battle=pharsalus");
    await expect(selection).toHaveText("Pharsalus");
    await page
      .getByRole("button", { name: "Show Cynoscephalae", exact: true })
      .click();
    await expect(selection).toHaveText("Cynoscephalae");
    await page.getByRole("button", { name: "Reset atlas view" }).click();
    await expect(
      page.getByRole("button", { name: "Show Cynoscephalae", exact: true }),
    ).toHaveCount(0);
  });
test("collections lead through an ordered timeline to the studies", async ({
  page,
}) => {
  await page.goto("/collections");
  await expect(page.locator(".collection-grid > a")).toHaveCount(
    collections.length,
  );
  const serbian = collections.find((x) => x.slug === "serbian-front")!;
  await page.getByRole("link", { name: new RegExp(serbian.title) }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    serbian.title,
  );
  const expected = collectionBattles(serbian, battles).map((b) => b.name);
  await expect(
    page.locator(".engagement-timeline .chronology span > a"),
  ).toHaveText(expected);
  await page
    .locator(".engagement-timeline")
    .getByRole("link", { name: "Battle of the Kolubara", exact: true })
    .click();
  await expect(page).toHaveURL(/\/battles\/kolubara\/$/);
  await page
    .getByRole("link", { name: `Part of the collection ${serbian.title} →` })
    .click();
  await expect(page).toHaveURL(/\/collections\/serbian-front\/$/);
});
test("campaign and collection pages draw schematic route maps", async ({
  page,
}) => {
  const italy = battles.filter(
    (b) => b.campaignId === "italian-campaign-of-1796-1797",
  );
  await page.goto("/campaigns/italian-campaign-of-1796-1797");
  await expect(
    page.getByRole("img", { name: new RegExp(`${italy.length} engagements`) }),
  ).toBeVisible();
  await expect(page.locator(".route-list a")).toHaveText(
    italy.map((b) => b.name),
  );
  await page.locator(".route-list a").first().click();
  await expect(page).toHaveURL(new RegExp(`/battles/${italy[0].slug}/$`));
  // A campaign with a narrative shows it, linked to its studies and sources.
  await page.goto("/campaigns/macedonian-invasion-of-persia");
  await expect(
    page.getByRole("heading", { name: "How the campaign unfolded" }),
  ).toBeVisible();
  await expect(
    page.locator(".campaign-narrative a[href='/battles/gaugamela/']"),
  ).toBeVisible();
  await page.locator(".campaign-narrative a[href='#source-1']").first().click();
  await expect(page.locator("#source-1")).toBeInViewport();
  // Its war page lists an annotated bibliography.
  await page.goto("/wars/alexander");
  await expect(
    page.getByRole("heading", { name: "War bibliography" }),
  ).toBeVisible();
  // A one-engagement campaign shows a locator, without a line or list.
  await page.goto("/campaigns/siege-of-toulon");
  await expect(page.locator(".route-map-single")).toBeVisible();
  await expect(page.locator(".route-list")).toHaveCount(0);
  // Alexander’s collection joins its engagements; Rome’s does not.
  await page.goto("/collections/alexander");
  expect(await page.locator(".route-map line").count()).toBeGreaterThan(0);
  await page.goto("/collections/rome");
  await expect(page.locator(".route-map line")).toHaveCount(0);
  await expect(page.locator(".route-map .route-marker")).not.toHaveCount(0);
});
test("commander pages chart and list a career in date order", async ({
  page,
}) => {
  const linked = (slug: string) =>
    battles.filter((b) =>
      commanders.find((c) => c.slug === slug)!.battleSlugs.includes(b.slug),
    );
  const napoleon = linked("napoleon-bonaparte");
  await page.goto("/commanders/napoleon-bonaparte");
  await expect(
    page.getByRole("img", {
      name: new RegExp(
        `${napoleon.length} linked engagements from 1793 to 1815`,
      ),
    }),
  ).toBeVisible();
  await expect(
    page.locator(".engagement-timeline .chronology span > a"),
  ).toHaveText(napoleon.map((b) => b.name));
  await expect(page.locator(".battle-grid")).toHaveCount(0);
  // A commander with one linked engagement keeps its card.
  const single = commanders.find((c) => linked(c.slug).length === 1)!;
  await page.goto(`/commanders/${single.slug}`);
  await expect(page.locator(".battle-grid .battle-card")).toHaveCount(1);
  await expect(page.locator(".career-strip")).toHaveCount(0);
});
test("engagement pages locate their marker in the atlas", async ({ page }) => {
  await page.goto("/battles/kolubara");
  await page
    .getByRole("link", { name: "Locate this engagement in the atlas →" })
    .click();
  await expect(page).toHaveURL(/\/atlas\/\?battle=kolubara$/);
  await expect(page.locator(".atlas-selection h2")).toHaveText(
    "Battle of the Kolubara",
  );
  await expect(
    page.getByRole("button", { name: "Show Battle of the Kolubara" }),
  ).toBeVisible();
});
test("commander search, profile and comparison", async ({ page }) => {
  await page.goto("/commanders");
  await page.getByLabel("Search commanders").fill("Hannibal");
  await page.getByRole("link", { name: /Hannibal Barca/ }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Hannibal Barca",
  );
  await expect(
    page
      .locator(".engagement-timeline")
      .getByRole("link", { name: "Cannae", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "Compare historical approaches" })
    .click();
  await page
    .getByLabel("Commander 1", { exact: true })
    .selectOption("hannibal-barca");
  await page
    .getByLabel("Commander 2", { exact: true })
    .selectOption("chester-w-nimitz");
  await expect(
    page.getByRole("columnheader", { name: "Hannibal Barca" }),
  ).toBeVisible();
  await expect(
    page.getByRole("columnheader", { name: "Chester W. Nimitz" }),
  ).toBeVisible();
});
test("lesson quiz accepts an answer, explains it and persists progress", async ({
  page,
}) => {
  await page.goto("/academy");
  await page
    .getByRole("link", { name: "Explore this learning path" })
    .first()
    .click();
  await page.getByRole("link", { name: /Strategy versus tactics/ }).click();
  await page
    .getByRole("radio", {
      name: "Tactical victory and political settlement are different problems.",
    })
    .check();
  await page
    .getByRole("radio", {
      name: "A political settlement favourable to Carthage.",
    })
    .check();
  await page
    .getByRole("radio", {
      name: "Whether the claim relies on a result the general could not yet know.",
    })
    .check();
  await page.getByRole("button", { name: "Check my understanding" }).click();
  await expect(page.locator(".quiz").getByRole("status")).toContainText("3/3");
  await page.reload();
  await expect(page.getByText("Previously completed")).toBeVisible();
  await page.getByRole("link", { name: "Back to course" }).click();
  await expect(page.getByText("1 of 5 lessons completed")).toBeVisible();
});
test("a leadership lesson shows its three readings and saves progress", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "Leadership Lessons", exact: true })
    .click();
  await expect(page).toHaveURL(/\/leadership\/$/);
  await page
    .getByRole("link", { name: /Open this volume/ })
    .first()
    .click();
  await expect(
    page.getByText("Did Napoleon get worse, or did the problem get harder?"),
  ).toBeVisible();
  // The lesson list comes first; the strength-and-shadow table links it again.
  await page
    .getByRole("link", { name: /Knowing when to stop/ })
    .first()
    .click();
  for (const name of [
    "What happened",
    "Without hindsight",
    "What research can add",
    "Where the same behaviour failed",
  ])
    await expect(page.getByRole("heading", { name, level: 2 })).toBeVisible();
  await expect(page.getByText("Research base: contested.")).toBeVisible();
  await page
    .getByRole("radio", { name: "That if it failed he would leave at once." })
    .check();
  await page.getByRole("radio", { name: "Before the first snowfall." }).check();
  await page
    .getByRole("radio", {
      name: "The finding is unsettled, and it fits Moscow badly.",
    })
    .check();
  await page.getByRole("button", { name: "Check my understanding" }).click();
  await expect(page.locator(".quiz").getByRole("status")).toContainText("3/3");
  await page.getByRole("link", { name: "Back to volume" }).click();
  await expect(page.getByText("1 of 19 lessons completed")).toBeVisible();
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/leadership/napoleon-bonaparte/knowing-when-to-stop");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
test("leadership lessons are linked from the hub, profiles, studies and search", async ({
  page,
}) => {
  await page.goto("/leadership/napoleon-bonaparte");
  await expect(
    page.getByRole("heading", { name: "Strengths and their shadows" }),
  ).toBeVisible();
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(20);
  await page.goto("/commanders/napoleon-bonaparte");
  await expect(
    page.getByRole("heading", { name: /Leadership lessons/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: /^19 Leadership Lessons from Napoleon/ }),
  ).toBeVisible();
  await page.goto("/battles/borodino");
  await page.getByRole("link", { name: /The last reserve/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/napoleon-bonaparte\/the-last-reserve\/$/,
  );
  await page.goto("/search?q=dissent&type=Leadership");
  await expect(
    page.getByRole("link", { name: /Who can tell you no\?/ }),
  ).toBeVisible();
});
test("the Alexander volume is listed and linked across the site", async ({
  page,
}) => {
  await page.goto("/leadership");
  await expect(
    page.getByRole("heading", {
      name: "Leadership Lessons from Alexander the Great",
    }),
  ).toBeVisible();
  await page.goto("/leadership/alexander-the-great");
  await expect(
    page.getByText(
      "Did his army stop following him, or did he stop leading it?",
    ),
  ).toBeVisible();
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(14);
  await page.goto("/commanders/alexander-the-great");
  await expect(
    page.getByRole("link", {
      name: /Leadership Lessons from Alexander the Great/,
    }),
  ).toBeVisible();
  await page.goto("/battles/hydaspes");
  await page
    .getByRole("link", { name: /The river they would not cross/ })
    .click();
  await expect(page).toHaveURL(
    /\/leadership\/alexander-the-great\/the-river-they-would-not-cross\/$/,
  );
});
test("the Serbian Supreme Command volume is shared by its commanders", async ({
  page,
}) => {
  await page.goto("/leadership/radomir-putnik");
  await expect(
    page.getByText(
      "Did its commanders make Serbia’s endurance, or did they keep from wasting it?",
    ),
  ).toBeVisible();
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(13);
  await page.goto("/commanders/zivojin-misic");
  await expect(
    page.getByRole("link", {
      name: /Leadership Lessons from the Serbian Supreme Command/,
    }),
  ).toBeVisible();
  await page.goto("/battles/kolubara");
  await page.getByRole("link", { name: /The capital or the army/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/radomir-putnik\/the-capital-or-the-army\/$/,
  );
});
test("the Western Front volume is listed and linked across the site", async ({
  page,
}) => {
  await page.goto("/leadership/douglas-haig");
  await expect(
    page.getByText(
      "Did the generals learn, and was the learning worth its price?",
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A volume in progress" }),
  ).toHaveCount(0);
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(13);
  await page.goto("/commanders/ferdinand-foch");
  await expect(
    page.getByRole("link", { name: /Leadership Lessons from Foch and Haig/ }),
  ).toBeVisible();
  await page.goto("/battles/operation-michael");
  await page.getByRole("link", { name: /The day the front broke/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/douglas-haig\/the-day-the-front-broke\/$/,
  );
});
test("the Wellington volume lists all its lessons", async ({ page }) => {
  await page.goto("/leadership/arthur-wellesley");
  await expect(
    page.getByText("Can caution be a form of daring?", { exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A volume in progress" }),
  ).toHaveCount(0);
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(13);
  await page.goto("/commanders/arthur-wellesley");
  await expect(
    page.getByRole("link", { name: /Leadership Lessons from Wellington/ }),
  ).toBeVisible();
  await page.goto("/battles/salamanca-1812");
  await page.getByRole("link", { name: /The afternoon at Salamanca/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/arthur-wellesley\/the-afternoon-at-salamanca\/$/,
  );
});
test("the Caesar volume lists all its lessons", async ({ page }) => {
  await page.goto("/leadership/julius-caesar");
  await expect(
    page.getByText(
      "What won Caesar his wars: his speed, his soldiers, his enemies’ divisions, or his own account of them?",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A volume in progress" }),
  ).toHaveCount(0);
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(13);
  await page.goto("/commanders/julius-caesar");
  await expect(
    page.getByRole("link", { name: /Leadership Lessons from Julius Caesar/ }),
  ).toBeVisible();
  await page.goto("/battles/gergovia");
  await page.getByRole("link", { name: /Defeat in his own words/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/julius-caesar\/the-reverse-explained\/$/,
  );
});
test("the Hannibal and Scipio volume lists all its lessons", async ({
  page,
}) => {
  await page.goto("/leadership/hannibal-barca");
  await expect(
    page.getByText(
      "Why did the better tactician lose the war: Hannibal’s strategy, Rome’s system, Scipio’s command, or the record written by the winners?",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A volume in progress" }),
  ).toHaveCount(0);
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(14);
  await page.goto("/commanders/scipio-africanus");
  await expect(
    page.getByRole("link", {
      name: /Leadership Lessons from Hannibal and Scipio/,
    }),
  ).toBeVisible();
  await page.goto("/battles/ilipa");
  await page.getByRole("link", { name: /Learning from the enemy/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/hannibal-barca\/learning-from-the-enemy\/$/,
  );
  await page.goto("/battles/trebia");
  await page.getByRole("link", { name: /Reading the consul/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/hannibal-barca\/reading-the-consul\/$/,
  );
  await page.goto("/battles/new-carthage");
  await page.getByRole("link", { name: /The young commander/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/hannibal-barca\/the-young-commander\/$/,
  );
  await page.goto("/battles/zama");
  await page.getByRole("link", { name: /The meeting at Zama/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/hannibal-barca\/the-meeting-at-zama\/$/,
  );
});
test("the Grant and Lee volume lists all its lessons", async ({ page }) => {
  await page.goto("/leadership/ulysses-s-grant");
  await expect(
    page.getByText(
      "Why did Grant win: persistence, the Union’s resources, Lee’s own choices, or does the record decide what we see?",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A volume in progress" }),
  ).toHaveCount(0);
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(14);
  await page.goto("/commanders/robert-e-lee");
  await expect(
    page.getByRole("link", { name: /Leadership Lessons from Grant and Lee/ }),
  ).toBeVisible();
  await page.goto("/battles/gettysburg");
  await page.getByRole("link", { name: /The third day/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/ulysses-s-grant\/the-third-day\/$/,
  );
  await page.goto("/battles/spotsylvania");
  await page.getByRole("link", { name: /Fight it out on this line/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/ulysses-s-grant\/fight-it-out-on-this-line\/$/,
  );
  await page.goto("/battles/fort-donelson");
  await page.getByRole("link", { name: /Unconditional surrender/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/ulysses-s-grant\/unconditional-surrender\/$/,
  );
  await page.goto("/battles/chancellorsville");
  await page.getByRole("link", { name: /The divided army/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/ulysses-s-grant\/the-divided-army\/$/,
  );
  await page.goto("/battles/petersburg");
  await page
    .getByRole("link", { name: /The army that could not be replaced/ })
    .click();
  await expect(page).toHaveURL(
    /\/leadership\/ulysses-s-grant\/the-army-that-could-not-be-replaced\/$/,
  );
  await page.goto("/battles/vicksburg");
  await page.getByRole("link", { name: /Cutting loose/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/ulysses-s-grant\/cutting-loose\/$/,
  );
});
test("the volumes are compared problem by problem", async ({ page }) => {
  await page.goto("/leadership");
  await page.getByRole("link", { name: /Compare the volumes/ }).click();
  await expect(page).toHaveURL(/\/leadership\/compare\/$/);
  await expect(
    page.getByRole("heading", { name: "The same problem, eleven records" }),
  ).toBeVisible();
  await expect(page.locator(".compare-problem")).toHaveCount(14);
  await expect(page.locator(".compare-note")).toHaveCount(14);
  const stopping = page.locator("#stopping");
  await expect(stopping.locator(".compare-card")).toHaveCount(21);
  const government = page.locator("#government-at-home");
  await expect(government.locator(".compare-card")).toHaveCount(11);
  await expect(government.getByText("No lesson in this volume")).toHaveCount(3);
  const through = page.locator("#commanding-through-others");
  await expect(through.locator(".compare-card")).toHaveCount(8);
  await expect(through.getByText("No lesson in this volume")).toHaveCount(5);
  // At medium widths the eleventh column spans the last row of two.
  await page.setViewportSize({ width: 1000, height: 900 });
  const widths = await stopping.evaluate((section) => {
    const grid = section.querySelector(".compare-grid")!;
    const last = grid.lastElementChild!;
    return [
      grid.getBoundingClientRect().width,
      last.getBoundingClientRect().width,
    ];
  });
  expect(widths[1]).toBeCloseTo(widths[0], 0);
  await expect(
    page.locator("#rebuilding").getByText("No lesson in this volume"),
  ).toHaveCount(5);
  await expect(stopping.getByText("Interpretation")).toBeVisible();
  await expect(
    page.locator("#taking-over").getByText("No lesson in this volume"),
  ).toHaveCount(4);
  await stopping.getByRole("link", { name: /Staying at Tyre/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/alexander-the-great\/staying-at-tyre\/$/,
  );
  await page
    .locator(".leadership-compare-links")
    .getByRole("link", { name: "When to stop, when to persist" })
    .click();
  await expect(page).toHaveURL(/\/leadership\/compare\/#stopping$/);
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/leadership/compare");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
test("extended learning paths are listed and their lessons persist progress", async ({
  page,
}) => {
  await page.goto("/academy");
  await expect(
    page.getByRole("heading", { name: "Classical Warfare", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", {
      name: "Industrial and World Wars",
      exact: true,
    }),
  ).toBeVisible();
  // Industrial and World Wars is the six-lesson course among the ten paths.
  await expect(
    page.locator(".course-grid").first().getByText("0 of 6 lessons completed"),
  ).toBeVisible();
  await page.goto("/academy/classical-warfare");
  await page.getByRole("link", { name: /Historical siege warfare/ }).click();
  await expect(page).toHaveTitle(/Historical siege warfare/);
  await page.getByText("Approach to the evidence").click();
  await expect(page.getByText(/Assess specific claims/)).toBeVisible();
  await page
    .getByRole("radio", {
      name: "Roman forces faced pressure from inside and outside",
    })
    .check();
  await page
    .getByRole("radio", { name: "The experience of civilians." })
    .check();
  await page
    .getByRole("radio", {
      name: "He was both a participant and an advocate for his own reputation.",
    })
    .check();
  await page.getByRole("button", { name: "Check my understanding" }).click();
  await expect(page.locator(".quiz-feedback").first()).toContainText("3/3");
  await page.reload();
  await expect(page.getByText("Previously completed")).toBeVisible();
  await page.getByRole("link", { name: "Back to course" }).click();
  await expect(page.getByText("1 of 5 lessons completed")).toBeVisible();
});
test("decision feedback separates history and counterfactual and persists", async ({
  page,
}) => {
  await page.goto("/simulator/hold-the-ridge");
  await expect(
    page.getByRole("heading", { name: "What remains uncertain" }),
  ).toBeVisible();
  await page.getByRole("radio", { name: /Withdraw early/ }).check();
  await page.getByRole("button", { name: "Examine this decision" }).click();
  await expect(
    page.getByRole("heading", { name: "What actually happened" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Counterfactual interpretation" }),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "What actually happened" }),
  ).toBeVisible();
  await expect(
    page.getByRole("radio", { name: /Withdraw early/ }),
  ).toBeChecked();
  await page.getByRole("button", { name: "Explore another approach" }).click();
  await expect(
    page.getByRole("button", { name: "Examine this decision" }),
  ).toBeDisabled();
});
test("every historical exercise is usable", async ({ page }) => {
  for (const { slug } of scenarios) {
    await page.goto(`/simulator/${slug}`);
    await page.getByRole("radio").first().check();
    await page.getByRole("button", { name: "Examine this decision" }).click();
    await expect(
      page.getByRole("heading", { name: "What actually happened" }),
    ).toBeVisible();
  }
});
test("bookmarks survive reload and can be removed", async ({ page }) => {
  await page.goto("/battles/waterloo");
  await page
    .getByRole("button", { name: "Save to collection", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Saved to collection" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Saved to collection" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.goto("/saved");
  await expect(
    page
      .locator(".saved-records")
      .first()
      .getByRole("link", { name: /Waterloo/ }),
  ).toBeVisible();
  await page.goto("/battles/waterloo");
  await page.getByRole("button", { name: "Saved to collection" }).click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Save to collection", exact: true }),
  ).toHaveAttribute("aria-pressed", "false");
});
test("progress can be downloaded and restored in an empty browser", async ({
  page,
}) => {
  await page.goto("/battles/waterloo");
  await page
    .getByRole("button", { name: "Save to collection", exact: true })
    .click();
  await page.goto("/saved");
  const summary = page.getByTestId("progress-summary");
  await expect(summary).toContainText("1 saved record");
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download my progress" }).click(),
  ]);
  expect(download.suggestedFilename()).toMatch(
    /^war-tactics-academy-progress-\d{4}-\d{2}-\d{2}\.json$/,
  );
  const file = await download.path();
  const saved = JSON.parse(await readFile(file, "utf8"));
  expect(saved.format).toBe("war-tactics-academy-progress");
  expect(saved.progress.bookmarks[0].href).toBe("/battles/waterloo");
  await expect(page.locator(".progress-transfer [role=status]")).toContainText(
    "Downloaded",
  );

  // An empty browser: nothing to download, but the file restores everything.
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(summary).toHaveText("This browser holds no progress yet.");
  await expect(
    page.getByRole("button", { name: "Download my progress" }),
  ).toBeDisabled();
  const chooser = page.getByLabel("Progress file to restore");
  await chooser.setInputFiles({
    name: "notes.json",
    mimeType: "application/json",
    buffer: Buffer.from('{"hello":"world"}'),
  });
  await expect(page.locator(".progress-transfer [role=alert]")).toContainText(
    "not a War Tactics Academy progress file",
  );
  await chooser.setInputFiles(file);
  await expect(page.getByText(/holds 1 saved record/).last()).toBeVisible();
  await page.getByRole("button", { name: "Restore this progress" }).click();
  await expect(page.locator(".progress-transfer [role=alert]")).toHaveCount(0);
  await expect(page.locator(".progress-transfer [role=status]")).toContainText(
    "Progress restored",
  );
  await expect(
    page
      .locator(".saved-records")
      .first()
      .getByRole("link", { name: /Waterloo/ }),
  ).toBeVisible();
  await page.reload();
  await expect(summary).toContainText("1 saved record");

  // With progress already here, the reader chooses to add or replace.
  await chooser.setInputFiles(file);
  await expect(
    page.getByRole("button", { name: "Add to this browser's progress" }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Replace this browser's progress" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Cancel" }).click();
  await expect(
    page.getByRole("button", { name: "Add to this browser's progress" }),
  ).toHaveCount(0);
});
test("an advanced lesson saves a written answer and compares it with a model", async ({
  page,
}) => {
  await page.goto("/academy");
  const advanced = page.locator(".advanced-studies");
  await expect(
    advanced.getByRole("heading", { name: "Weighing the Witnesses" }),
  ).toBeVisible();
  await expect(advanced.getByText("0 of 6 lessons completed")).toBeVisible();
  await page.goto("/academy/weighing-the-witnesses/the-late-witness");
  await expect(page.locator(".lesson-readings li")).toHaveCount(4);
  await expect(
    page.getByRole("button", { name: "Check my understanding" }),
  ).toHaveCount(0);
  const compare = page.getByRole("button", {
    name: "Compare with a model answer",
  });
  await expect(compare).toBeDisabled();
  const answer = page.getByLabel("Your answer");
  await expect(answer).toBeEnabled();
  await answer.fill(
    "The cut knot has no named witness; Aristobulus, who was there, has the pin.",
  );
  await page.getByRole("button", { name: "Save my answer" }).click();
  await expect(page.locator(".written-response [role=status]")).toContainText(
    "Answer saved",
  );
  await compare.click();
  await expect(
    page.getByRole("heading", { name: "A model answer" }),
  ).toBeVisible();
  const criteria = page.locator(".written-response-criterion input");
  await expect(criteria).toHaveCount(5);
  await criteria.first().check();
  await expect(criteria.first()).toBeChecked();
  await page.reload();
  await expect(answer).toHaveValue(/Aristobulus, who was there/);
  await expect(
    page.getByRole("button", { name: "Save changes" }),
  ).toBeDisabled();
  await page.getByRole("link", { name: "Back to course" }).click();
  await expect(page.getByText("1 of 6 lessons completed")).toBeVisible();
  await page.goto("/saved");
  await expect(page.getByTestId("progress-summary")).toContainText(
    "1 written answer",
  );
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download my progress" }).click(),
  ]);
  const saved = JSON.parse(await readFile(await download.path(), "utf8"));
  expect(
    saved.progress.responses["weighing-the-witnesses/the-late-witness"],
  ).toMatch(/Aristobulus/);
});
test("decisions embedded in an advanced lesson work independently", async ({
  page,
}) => {
  await page.goto("/academy/fourteen-decisions/italy-and-switzerland");
  const decisions = page.locator(".lesson-decision");
  await expect(decisions).toHaveCount(2);
  const first = decisions.nth(0);
  const second = decisions.nth(1);
  const lift = first.getByRole("radio", { name: /Lift the siege at once/ });
  await lift.check();
  await second
    .getByRole("radio", { name: /Strike Korsakov and Hotze now/ })
    .check();
  // Each exercise has its own group of options.
  await expect(lift).toBeChecked();
  await first.getByRole("button", { name: "Examine this decision" }).click();
  await expect(first.getByText("What actually happened")).toBeVisible();
  await expect(second.getByText("What actually happened")).toHaveCount(0);
  await first.getByText("Debrief: read after you decide").click();
  await expect(
    first.getByRole("link", { name: /Speed, and what it is spent on/ }),
  ).toBeVisible();
  await expect(page.getByLabel("Your answer")).toBeVisible();
});
test("the Rome and First World War sequences embed their exercises", async ({
  page,
}) => {
  await page.goto("/academy/rome-in-ten-decisions");
  await expect(page.locator(".lesson-list > a")).toHaveCount(5);
  await page.goto("/academy/rome-in-ten-decisions/civil-war");
  await expect(page.locator(".lesson-decision")).toHaveCount(3);
  await page.goto("/academy/first-world-war-in-ten-decisions/serbia-1915");
  await expect(page.locator(".lesson-decision")).toHaveCount(2);
  await expect(
    page.getByRole("heading", { name: "November 1915", exact: true }),
  ).toBeVisible();
  await page.goto("/simulator/believe-the-report");
  await expect(
    page
      .locator(".academy-links")
      .getByRole("link", { name: /Teutoburg Forest/ }),
  ).toBeVisible();
});
test("seminar prompts take a saved answer without completing the lesson", async ({
  page,
}) => {
  await page.goto("/leadership/napoleon-bonaparte/knowing-when-to-stop");
  const answer = page.locator(".seminar-answer textarea");
  await expect(answer).toBeEnabled();
  await answer.fill("Acre was given up; Moscow was not. The stake differed.");
  await page
    .locator(".seminar-answer")
    .getByRole("button", { name: "Save my answer" })
    .click();
  await expect(page.locator(".seminar-answer [role=status]")).toContainText(
    "Answer saved",
  );
  await page.reload();
  await expect(answer).toHaveValue(/The stake differed/);
  await page.goto("/leadership/napoleon-bonaparte");
  await expect(page.getByText("0 of 19 lessons completed")).toBeVisible();
  await page.goto("/leadership/napoleon-bonaparte/knowing-when-to-stop");
  await page
    .locator(".seminar-answer")
    .getByRole("button", { name: "Delete my answer" })
    .click();
  await expect(answer).toHaveValue("");
  await page.goto("/academy/classical-warfare/siege-warfare");
  await page.locator(".seminar-answer textarea").fill("A first answer.");
  await page
    .locator(".seminar-answer")
    .getByRole("button", { name: "Save my answer" })
    .click();
  await page.goto("/saved");
  await expect(page.getByTestId("progress-summary")).toContainText(
    "1 written answer",
  );
});
test("a seminar lesson links its model answer to the comparison notes", async ({
  page,
}) => {
  await page.goto("/academy/reading-across-the-volumes/who-can-say-no");
  await page
    .getByLabel("Your answer")
    .fill("Yi refused; the court condemned him.");
  await page.getByRole("button", { name: "Save my answer" }).click();
  await page
    .getByRole("button", { name: "Compare with a model answer" })
    .click();
  await page
    .locator(".written-response-model")
    .getByRole("link", { name: "The government at home" })
    .click();
  await expect(page).toHaveURL(/\/leadership\/compare\/?#government-at-home$/);
  await expect(page.locator("#government-at-home")).toBeInViewport();
});
test("related pages link to the advanced studies that use them", async ({
  page,
}) => {
  await page.goto("/leadership/julius-caesar/how-to-read-caesar");
  await expect(
    page
      .locator(".academy-links")
      .getByRole("link", { name: /The commander’s own account/ }),
  ).toBeVisible();
  await page.goto("/leadership/compare");
  await expect(
    page
      .locator("#dissent .academy-links")
      .getByRole("link", { name: /Who can say no/ }),
  ).toBeVisible();
  await page.goto("/campaigns/battle-of-britain");
  await expect(
    page.locator(".academy-links").getByRole("link", { name: /Numbers/ }),
  ).toBeVisible();
  await page.goto("/simulator/grouchy-on-18-june");
  await page
    .locator(".academy-links")
    .getByRole("link", { name: /From the Katzbach to Waterloo/ })
    .click();
  await expect(page).toHaveURL(
    /fourteen-decisions\/from-the-katzbach-to-waterloo\/?$/,
  );
});
// WCAG 1.4.10 Reflow: at 320 CSS px (400% zoom) pages must not scroll
// sideways; tables and maps may scroll inside their own box. 640 px stands
// for 200% zoom (1.4.4 Resize text).
for (const width of [320, 640])
  test(`every kind of page reflows at ${width} px without sideways scrolling`, async ({
    page,
  }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width, height: 800 });
    const overflowing: string[] = [];
    for (const route of [
      "/",
      "/battles/",
      "/battles/?view=list",
      "/battles/waterloo/",
      // Six replay phases, the most any study has.
      "/battles/dyrrhachium/",
      "/atlas/",
      "/commanders/",
      "/commanders/napoleon-bonaparte/",
      "/commanders/compare/",
      "/wars/first-world-war/",
      "/campaigns/waterloo-campaign/",
      "/collections/serbian-front/",
      "/academy/",
      "/academy/classical-warfare/siege-warfare/",
      "/academy/weighing-the-witnesses/the-late-witness/",
      "/academy/fourteen-decisions/russia/",
      "/leadership/",
      "/leadership/napoleons-marshals/",
      "/leadership/napoleons-marshals/the-batons-of-1804/",
      "/leadership/compare/",
      "/simulator/grouchy-on-18-june/",
      "/library/",
      "/search/?q=waterloo",
      "/saved/",
      "/about/",
    ]) {
      await page.goto(route);
      await expect(page.getByRole("main")).toBeVisible();
      const over = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      if (over > 0) overflowing.push(`${route} (+${over}px)`);
    }
    expect(overflowing).toEqual([]);
  });
test("media library filters records and loads official embeds on request", async ({
  page,
}) => {
  await page.route(/youtube(-nocookie)?\.com/, (r) => r.abort());
  const count = (n: number) => `${n} ${n === 1 ? "resource" : "resources"}`;
  const portraits = media.filter((m) => m.kind === "portrait").length;
  const videos = media.filter((m) => m.kind === "video").length;
  await page.goto("/library");
  await expect(page.getByRole("status")).toHaveText(count(media.length));
  await page.getByLabel("Media type").selectOption("portrait");
  await expect(page.getByRole("status")).toHaveText(count(portraits));
  await page.getByLabel("Search media").fill("Ulysses S. Grant portrait");
  await expect(page.getByRole("status")).toHaveText("1 resource");
  await page.getByLabel("Search media").fill("no such record");
  await page.getByRole("button", { name: "Clear media filters" }).click();
  await expect(page.getByRole("status")).toHaveText(count(media.length));
  await page.getByRole("link", { name: "Documentaries & lectures" }).click();
  await expect(page).toHaveURL(/\/library\/videos\/$/);
  await expect(page.getByRole("status")).toHaveText(count(videos));
  await expect(page.locator("iframe")).toHaveCount(0);
  await page
    .getByRole("button", {
      name: "Load video: Archives Live: D-Day",
      exact: true,
    })
    .click();
  await expect(
    page.getByTitle("Archives Live: D-Day", { exact: true }),
  ).toHaveAttribute("src", /^https:\/\/www\.youtube-nocookie\.com\/embed\//);
  await page
    .getByRole("link", { name: "Study: Operation Overlord (Normandy) →" })
    .first()
    .click();
  await expect(page).toHaveURL(/battles\/normandy\/$/);
});
test("battle pages list their linked media and omit the section when none", async ({
  page,
}) => {
  await page.goto("/battles/gettysburg");
  const section = page.getByRole("region", { name: "Maps, images and film" });
  await expect(
    section.getByRole("heading", {
      name: "Bachelder's map of the Gettysburg battlefield",
    }),
  ).toBeVisible();
  await expect(section.locator(".media-card")).toHaveCount(
    media.filter((m) => (m.battleSlugs as string[]).includes("gettysburg"))
      .length,
  );
  // The cards do not link back to the page they are on.
  await expect(section.getByRole("link", { name: /^Study:/ })).toHaveCount(0);
  await expect(
    section.getByRole("link", { name: "Profile: Robert E. Lee →" }).first(),
  ).toBeVisible();
  // An artwork shows its image, credited and licensed in its caption.
  const photo = section.locator("figure", {
    has: page.getByRole("img", { name: /A Harvest of Death/ }),
  });
  await expect(photo).toContainText("CC0");
  const bare = battles.find(
    (b) => !media.some((m) => (m.battleSlugs as string[]).includes(b.slug)),
  )!;
  await page.goto(`/battles/${bare.slug}`);
  await expect(page.locator("h1")).toBeVisible();
  await expect(
    page.getByRole("region", { name: "Maps, images and film" }),
  ).toHaveCount(0);
});
test("commander portrait carries attribution and degrades if unavailable", async ({
  page,
}) => {
  await page.goto("/commanders/ulysses-s-grant");
  const portrait = page.locator(".profile-intro figure");
  await expect(
    portrait.getByRole("link", { name: /Ulysses S. Grant portrait/ }),
  ).toBeVisible();
  await expect(portrait).toContainText("Public domain");
  await page.route("https://catalog.archives.gov/**", (r) => r.abort());
  await page.reload();
  await expect(portrait).toContainText("Image unavailable");
  await expect(
    portrait.getByRole("link", { name: /Ulysses S. Grant portrait/ }),
  ).toBeVisible();
});
test("a profile with a bibliography lists it in place of its single source", async ({
  page,
}) => {
  await page.goto("/commanders/ulysses-s-grant");
  const bibliography = page.locator("section.bibliography");
  await expect(
    page.getByRole("heading", { name: "Profile bibliography" }),
  ).toBeVisible();
  await expect(bibliography.locator("li")).toHaveCount(3);
  await expect(bibliography.locator("li").first()).toContainText(
    "Encyclopedia Virginia",
  );
  await expect(
    page.getByRole("heading", { name: "Sources & further reading" }),
  ).toHaveCount(0);
  // Every profile now has one; the last batch (J13) included Hindenburg.
  await page.goto("/commanders/paul-von-hindenburg");
  await expect(page.locator("section.bibliography li")).toHaveCount(3);
  await expect(
    page.getByRole("heading", { name: "Sources & further reading" }),
  ).toHaveCount(0);
});
test("commander profile shows its command record and role filter", async ({
  page,
}) => {
  await page.goto("/commanders");
  await page.getByLabel("Commander type").selectOption("Naval commander");
  await expect(page.getByRole("status")).toContainText(
    `${commanders.filter((c) => c.details.category === "Naval commander").length} historical figures`,
  );
  await page.getByRole("link", { name: /Yi Sun-sin/ }).click();
  await expect(page).toHaveTitle(/Yi Sun-sin/);
  await expect(
    page.getByRole("heading", { name: /Command record/ }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Chronology" }),
  ).toBeAttached();
  // The profile's own chronology comes first; the command record adds one
  // list per year of linked studies.
  await expect(page.locator(".chronology").first()).toContainText(
    "Myeongnyang",
  );
  await expect(
    page.getByRole("heading", { name: "Defeats & reverses" }),
  ).toBeVisible();
});
test("comparison includes principal commands and notable decisions", async ({
  page,
}) => {
  await page.goto("/commanders/compare");
  await expect(
    page.getByRole("rowheader", { name: "Principal commands" }),
  ).toBeVisible();
  await expect(
    page.getByRole("row", { name: /A notable decision/ }),
  ).toContainText("Pratzen");
});
test("war page shows participants, chronology and key commanders", async ({
  page,
}) => {
  await page.goto("/wars/punic");
  await expect(page).toHaveTitle(/Second Punic War/);
  await expect(
    page.getByRole("heading", { name: "Principal participants" }),
  ).toBeVisible();
  await expect(page.locator(".war-context .chronology")).toContainText(
    "Battle of Cannae",
  );
  // A study source shares the name, so target the profile link.
  await page
    .getByRole("link", { name: "Hannibal Barca", exact: true })
    .and(page.locator('[href*="/commanders/"]'))
    .click();
  await expect(page).toHaveURL(/commanders\/hannibal-barca\/$/);
});
test("a converted study cites each sentence and its notes lead to the sources", async ({
  page,
}) => {
  await page.goto("/battles/tuyuti");
  const chronology = page.locator(".analysis-section").filter({
    has: page.getByRole("heading", { name: "Chronological phases" }),
  });
  await expect(chronology.locator(".section-refs")).toHaveCount(0);
  await chronology.getByRole("link", { name: "Note 1" }).first().click();
  await expect(page).toHaveURL(/#s7-note-1$/);
  const note = page.locator("#s7-note-1");
  await expect(note).toContainText(
    "George Thompson, The War in Paraguay, p. 143",
  );
  await note.getByRole("link").click();
  await expect(page).toHaveURL(/#source-1$/);
  await expect(page.locator("#source-1")).toContainText("Primary source");
});
test("study sections cite their sources by note and perspectives show every field", async ({
  page,
}) => {
  // Every study now cites sentence by sentence; Admin Box, converted last, stands for them.
  await page.goto("/battles/admin-box");
  const terrain = page.locator(".analysis-section").filter({
    has: page.getByRole("heading", { name: "Geography and terrain" }),
  });
  await expect(terrain.locator(".section-refs")).toHaveCount(0);
  await terrain.getByRole("link", { name: "Note 1" }).first().click();
  await expect(page).toHaveURL(/#s4-note-1$/);
  const note = page.locator("#s4-note-1");
  await expect(note).toContainText("pp. 137–140");
  await note.getByRole("link").click();
  await expect(page).toHaveURL(/#source-1$/);
  await expect(page.locator("#source-1")).toContainText("Kirby");
  await page.goto("/battles/austerlitz");
  const perspectives = page.locator(".perspective-grid > article");
  await expect(perspectives).toHaveCount(2);
  for (const label of [
    "Available forces",
    "Terrain considerations",
    "Logistics",
    "Outcome & retrospective interpretation",
  ])
    await expect(
      perspectives.first().getByRole("heading", { name: label }),
    ).toBeVisible();
});
test("engagement category filter distinguishes operations", async ({
  page,
}) => {
  await page.goto("/battles");
  await page.getByLabel("Engagement category").selectOption("Operation");
  const operations = battles.filter((b) => b.kind === "Operation").length;
  await expect(page.getByRole("status")).toHaveText(
    `${operations} engagements`,
  );
  await page
    .getByRole("link", { name: /Operation Overlord \(Normandy\)/ })
    .click();
  await expect(page.getByText("North-west Europe campaign")).toBeVisible();
});
test("pages publish descriptive metadata and a sitemap", async ({ page }) => {
  await page.goto("/battles/waterloo/");
  await expect(page).toHaveTitle("Waterloo | War Tactics Academy");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    /Hundred Days/,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    "href",
    /\/battles\/waterloo\/$/,
  );
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
    "content",
    "article",
  );
  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute("content");
  expect(image).toMatch(/\/og\/battles\/waterloo\.png$/);
  await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
    "content",
    "summary_large_image",
  );
  const png = await page.request.get("/og/battles/waterloo.png");
  expect(png.ok()).toBe(true);
  expect(png.headers()["content-type"]).toBe("image/png");
  expect((await png.body()).subarray(1, 4).toString()).toBe("PNG");
  const sitemap = await page.request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  expect(xml).toContain("/battles/waterloo/</loc>");
  expect(xml).toContain("/academy/classical-warfare/siege-warfare/</loc>");
  expect(xml).toContain("/collections/serbian-front/</loc>");
  expect(xml).toContain("/leadership/compare/</loc>");
});
test("search lists nothing until there is a query or a type", async ({
  page,
}) => {
  // The index is a separate file, fetched only once a search starts.
  const indexRequests: string[] = [];
  page.on("request", (r) => {
    if (r.url().includes("/search-index.json")) indexRequests.push(r.url());
  });
  await page.goto("/search");
  await expect(page.getByText(/Search by name, place, date/)).toBeVisible();
  await expect(page.locator(".search-results")).toHaveCount(0);
  expect(indexRequests).toHaveLength(0);
  await page.goto("/search?type=Leadership");
  await expect(page.getByRole("status")).toContainText("results");
  await expect(
    page.locator(".search-results").getByRole("link").first(),
  ).toBeVisible();
  expect(indexRequests.length).toBeGreaterThan(0);
});
test("global search includes campaigns and learning", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("searchbox", { name: "Search the academy" })
    .fill("Waterloo");
  await page.getByRole("button", { name: "Submit search" }).click();
  await expect(page.locator(".search-results")).toContainText(
    "Waterloo campaign",
  );
  await page
    .getByLabel("Content type", { exact: true })
    .selectOption("Learning");
  await page.getByRole("button", { name: "Search", exact: true }).click();
  await expect(page.locator(".search-results")).toContainText(
    "Coalition warfare",
  );
});
test("search finds engagements by war, campaign and commander", async ({
  page,
}) => {
  // The exact title ranks first.
  await page.goto("/search?q=Waterloo");
  await expect(page.locator(".search-results h2").first()).toHaveText(
    "Waterloo",
  );
  // A campaign name finds its engagements, with the match explained.
  const front = battles.filter((b) => b.campaignId === "macedonian-front");
  await page.goto("/search?q=Macedonian+front&type=Battle");
  // The type filter is read from the URL after hydration; until then the
  // prerendered page lists every type, including commanders on that front.
  await expect(page.getByLabel("Content type")).toHaveValue("Battle");
  for (const b of front)
    await expect(
      page.locator(".search-results").getByRole("link", { name: b.name }),
    ).toBeVisible();
  await expect(page.locator(".search-meta").first()).toContainText(
    "Macedonian front",
  );
  // A commander's name finds the engagements linked to them in the catalog.
  await page.goto("/battles");
  await page.getByRole("textbox", { name: "Search battles" }).fill("Kutuzov");
  await expect(page.getByRole("status")).toHaveText(
    `${filterBattles(battles, { q: "Kutuzov" }, searchLinks).length} engagements`,
  );
  // Collections are searchable too.
  await page.goto("/search?q=Serbian+Front&type=Collection");
  await expect(page.locator(".search-results h2").first()).toHaveText(
    "The Serbian Front, 1914–1918",
  );
});
test("war to campaign to battle hierarchy", async ({ page }) => {
  await page.goto("/wars/napoleonic");
  await page
    .getByRole("link", { name: "Waterloo campaign", exact: true })
    .click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Waterloo campaign",
  );
  await page.getByRole("link", { name: /Time, terrain & coalition/ }).click();
  await expect(page).toHaveURL(/battles\/waterloo\/$/);
});
test("theme preference persists", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Light reading mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Dark reading mode" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});
test("mobile navigation opens and closes after navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page
    .getByRole("button", { name: "Open navigation", exact: true })
    .click();
  await expect(
    page.getByRole("navigation", { name: "Main navigation" }),
  ).toBeVisible();
  await page
    .getByRole("navigation", { name: "Main navigation" })
    .getByRole("link", { name: "The Academy", exact: true })
    .click();
  await expect(page).toHaveURL(/academy\/$/);
  await expect(
    page.getByRole("button", { name: "Open navigation", exact: true }),
  ).toHaveAttribute("aria-expanded", "false");
});
test("keyboard skip navigation reaches the main landmark", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();
});
for (const width of [375, 768, 1440])
  test(`responsive pages have no horizontal overflow at ${width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 1000 });
    for (const route of [
      "/",
      "/battles",
      "/battles/waterloo",
      "/commanders",
      "/commanders/compare",
      "/academy/foundations/terrain",
      "/academy/classical-warfare/siege-warfare",
      "/simulator/hold-the-ridge",
      "/atlas",
      "/library",
      "/commanders/ulysses-s-grant",
      "/collections/napoleon",
      "/battles?view=list",
      "/campaigns/serbian-campaign-of-1914",
      "/commanders/napoleon-bonaparte",
    ]) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth + 1,
        ),
        route,
      ).toBe(true);
    }
  });
for (const route of [
  "/",
  "/battles",
  "/battles/waterloo",
  "/commanders/compare",
  "/academy/foundations/strategy-and-tactics",
  "/academy/industrial-world-wars/air-and-naval-operations",
  "/simulator/hold-the-ridge",
  "/atlas",
  "/library",
  "/saved",
  "/academy/weighing-the-witnesses/the-commanders-own-account",
  "/academy/fourteen-decisions/italy-and-switzerland",
  "/academy/reading-across-the-volumes/reading-the-record-and-the-enemy",
  "/commanders/ulysses-s-grant",
  "/commanders/yi-sun-sin",
  "/battles/austerlitz",
  "/wars/punic",
  "/search?q=terrain",
  "/collections",
  "/collections/napoleon",
  "/battles?view=list",
  "/campaigns/italian-campaign-of-1796-1797",
  "/commanders/napoleon-bonaparte",
  "/leadership",
  "/leadership/napoleon-bonaparte",
  "/leadership/napoleon-bonaparte/how-to-read-napoleon",
  "/leadership/napoleon-bonaparte/knowing-when-to-stop",
  "/leadership/napoleon-bonaparte/plan-for-being-wrong",
  "/leadership/napoleon-bonaparte/words-that-win-and-words-that-spend-trust",
  "/leadership/napoleon-bonaparte/the-bottleneck",
  "/leadership/alexander-the-great",
  "/leadership/alexander-the-great/how-to-read-alexander",
  "/leadership/alexander-the-great/the-river-they-would-not-cross",
  "/leadership/alexander-the-great/parmenions-advice",
  "/leadership/alexander-the-great/opis",
  "/leadership/alexander-the-great/the-ledger-of-conquest",
  "/leadership/radomir-putnik",
  "/leadership/radomir-putnik/how-to-read-the-serbian-front",
  "/leadership/radomir-putnik/when-allies-ask-you-to-attack",
  "/leadership/radomir-putnik/who-decided",
  "/leadership/radomir-putnik/november-1915",
  "/leadership/radomir-putnik/the-retreat-that-kept-an-army",
  "/leadership/radomir-putnik/a-near-goal",
  "/leadership/radomir-putnik/the-people-left-behind",
  "/leadership/radomir-putnik/the-ledger-of-survival",
])
  test(`accessibility: ${route}`, async ({ page }) => {
    // axe takes 30 to 50 seconds on the 127-card catalog in every engine.
    test.setTimeout(90_000);
    await page.goto(route);
    await expect(page.getByRole("main")).toBeVisible();
    if (route === "/") await revealAll(page);
    const result = await new AxeBuilder({ page }).analyze();
    expect(
      result.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      ),
    ).toEqual([]);
  });
test("home sections reveal on scroll and respect reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  const commanders = page.locator(".home-content > .commander-grid");
  // Content that starts in view is never hidden.
  await expect(page.locator(".hero h1")).toHaveCSS("opacity", "1");
  await expect(commanders).toHaveCSS("opacity", "0");
  await commanders.scrollIntoViewIfNeeded();
  await expect(commanders).toHaveCSS("opacity", "1");
  // Jumping straight to the end must not leave skipped sections hidden.
  await page.reload();
  await page.evaluate(() =>
    window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
  );
  await expect(page.locator(".home-content > .era-strip")).toHaveCSS(
    "opacity",
    "1",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await expect(page.locator(".home-content > .challenge-banner")).toHaveCSS(
    "opacity",
    "1",
  );
  await expect(commanders).toHaveCSS("transform", "none");
});
test("main routes produce no browser runtime errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const route of [
    "/",
    "/battles",
    "/commanders",
    "/wars",
    "/collections",
    "/atlas",
    "/academy",
    "/leadership",
    "/leadership/napoleon-bonaparte/intuition-is-stored-work",
    "/simulator",
    "/library",
    "/library/videos/",
    "/about",
    "/saved",
    "/search?q=terrain",
  ]) {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    // Let link prefetches finish: WebKit reports fetches cancelled by the next
    // page.goto as errors, which a reader who stays on the page never triggers.
    await page.waitForLoadState("networkidle");
  }
  expect(errors).toEqual([]);
});

test("light theme maintains accessible contrast", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Light reading mode" }).click();
  for (const route of [
    "/",
    "/academy/foundations/strategy-and-tactics",
    "/simulator/hold-the-ridge",
    "/battles/austerlitz",
    "/commanders/yi-sun-sin",
    "/collections/serbian-front",
    "/saved",
    "/academy/weighing-the-witnesses/the-commanders-own-account",
    "/leadership/napoleon-bonaparte/how-to-read-napoleon",
  ]) {
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    if (route === "/") await revealAll(page);
    const result = await new AxeBuilder({ page }).analyze();
    expect(
      result.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      ),
    ).toEqual([]);
  }
});

test("the Yi volume lists all its lessons", async ({ page }) => {
  await page.goto("/leadership/yi-sun-sin");
  await expect(
    page.getByText(
      "How do you lead when your own government is the greater danger: by obedience, by evasion, by results, or does the record decide who was in danger?",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A volume in progress" }),
  ).toHaveCount(0);
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(13);
  await page.goto("/commanders/yi-sun-sin");
  await expect(
    page.getByRole("link", { name: /Leadership Lessons from Yi Sun-sin/ }),
  ).toBeVisible();
  await page.goto("/battles/myeongnyang");
  await page.getByRole("link", { name: /The remnant/ }).click();
  await expect(page).toHaveURL(/\/leadership\/yi-sun-sin\/the-remnant\/$/);
  await page.goto("/battles/nagashino");
  await page.getByRole("link", { name: /The new ship/ }).click();
  await expect(page).toHaveURL(/\/leadership\/yi-sun-sin\/the-new-ship\/$/);
  await page.goto("/battles/danghangpo");
  await page.getByRole("link", { name: /A way out/ }).click();
  await expect(page).toHaveURL(/\/leadership\/yi-sun-sin\/a-way-out\/$/);
  await page.goto("/battles/busanpo");
  await page.getByRole("link", { name: /What a fleet cannot do/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/yi-sun-sin\/what-a-fleet-cannot-do\/$/,
  );
  await page.goto("/battles/iwo-jima");
  await page.getByRole("link", { name: /The remnant/ }).click();
  await expect(page).toHaveURL(/\/leadership\/yi-sun-sin\/the-remnant\/$/);
  await page.goto("/battles/noryang");
  await page.getByRole("link", { name: /Noryang: the last battle/ }).click();
  await expect(page).toHaveURL(/\/leadership\/yi-sun-sin\/noryang\/$/);
  await page.goto("/battles/chancellorsville");
  await page.getByRole("link", { name: /Noryang: the last battle/ }).click();
  await expect(page).toHaveURL(/\/leadership\/yi-sun-sin\/noryang\/$/);
});

test("the marshals volume lists all its lessons", async ({ page }) => {
  await page.goto("/leadership/napoleons-marshals");
  await expect(
    page.getByText(
      "Why did men who won under Napoleon’s eye so often fail out of it: their talent, his system, or the problems he handed them, and how much of the answer was written by Napoleon himself?",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A volume in progress" }),
  ).toHaveCount(0);
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(14);
  await page.goto("/commanders/dominique-catherine-de-perignon");
  await expect(
    page.getByRole("link", {
      name: /^13 Leadership Lessons from Napoleon’s Marshals/,
    }),
  ).toBeVisible();
  await page.goto("/battles/katzbach");
  await page.getByRole("link", { name: /The autumn of 1813/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/napoleons-marshals\/the-autumn-of-1813\/$/,
  );
  await page.goto("/battles/zama");
  await page.getByRole("link", { name: /A marshal of another cause/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/napoleons-marshals\/a-marshal-of-another-cause\/$/,
  );
});

test("the Slim volume lists all its lessons", async ({ page }) => {
  await page.goto("/leadership/william-slim");
  await expect(
    page.getByText(
      "How do you rebuild an army that has learned to lose: by leadership, by means, through the enemy’s mistakes, or does the record decide what we see?",
      { exact: true },
    ),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "A volume in progress" }),
  ).toHaveCount(0);
  await expect(page.getByRole("table").getByRole("row")).toHaveCount(15);
  await page.goto("/commanders/william-slim");
  await expect(
    page.getByRole("link", { name: /Leadership Lessons from William Slim/ }),
  ).toBeVisible();
  await page.goto("/battles/admin-box");
  await page
    .getByRole("link", { name: /The army that expected to lose/ })
    .click();
  await expect(page).toHaveURL(
    /\/leadership\/william-slim\/the-army-that-expected-to-lose\/$/,
  );
  await page.goto("/battles/singapore-1942");
  await page.getByRole("link", { name: /Letting the enemy come/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/william-slim\/fighting-at-the-end-of-his-line\/$/,
  );
  await page.goto("/battles/gallabat");
  await page.getByRole("link", { name: /The first defeat/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/william-slim\/the-first-defeat\/$/,
  );
  await page.goto("/battles/stalingrad");
  await page.getByRole("link", { name: /Stand and be supplied/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/william-slim\/stand-and-be-supplied\/$/,
  );
  await page.goto("/battles/operation-thursday");
  await page
    .getByRole("link", { name: /The subordinate with a patron/ })
    .click();
  await expect(page).toHaveURL(
    /\/leadership\/william-slim\/the-subordinate-with-a-patron\/$/,
  );
  await page.goto("/battles/marne-1914");
  await page.getByRole("link", { name: /The changed plan/ }).click();
  await expect(page).toHaveURL(
    /\/leadership\/william-slim\/the-changed-plan\/$/,
  );
});
