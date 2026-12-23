import { describe, it, expect } from "vitest";
import { campaignDetails } from "../../data/campaign-details";
import { warDetails } from "../../data/war-details";
import { battles, campaigns } from "../../data/catalog";
import { research } from "../../data/research";

describe("campaign narratives", () => {
  const entries = Object.entries(campaignDetails);
  it("cover every campaign in the catalog", () =>
    expect(Object.keys(campaignDetails).sort()).toEqual([
      "adwa-campaign",
      "afzal-khan-s-expedition",
      "allied-invasion-of-paraguay-of-1866",
      "atlanta-campaign",
      "attila-s-invasion-of-gaul",
      "ayacucho-campaign-of-1824",
      "babur-s-invasion-of-hindustan",
      "balkan-and-greek-campaign-of-335",
      "baltic-fleet-voyage",
      "battle-of-britain",
      "battle-of-the-atlantic",
      "bolivar-s-new-granada-campaign-of-1819",
      "boudican-revolt",
      "burgoyne-s-northern-campaign",
      "burma-campaign",
      "caesar-s-civil-war",
      "caesar-s-conquest-of-gaul-58-53-bce",
      "campaign-in-france-1814",
      "campaign-in-syria-and-palestine",
      "campaign-of-1211-against-the-jin",
      "campaign-of-1870",
      "campaign-on-the-yangtze",
      "campaigns-in-bactria-and-sogdiana",
      "central-pacific-drive",
      "chancellorsville-campaign",
      "chinese-spring-offensive-of-1951",
      "conquest-of-syria",
      "constantine-s-italian-campaign",
      "cortes-s-campaign-of-1521",
      "crassus-s-parthian-expedition",
      "danube-campaign",
      "danubian-campaign-of-1789",
      "dardanelles-campaign",
      "deccan-campaign-of-1803",
      "delhi-campaign-of-1857",
      "east-african-campaign",
      "east-prussian-campaign",
      "eastern-front-in-1916",
      "egyptian-and-syrian-campaign",
      "emperor-yang-s-goguryeo-campaign-of-612",
      "final-soviet-offensives-of-1945",
      "first-invasion-of-zululand",
      "gallic-revolt-of-52-bce",
      "german-campaign-of-1813",
      "german-invasion-of-the-soviet-union",
      "german-summer-offensive-of-1942",
      "gettysburg-campaign",
      "gothic-war-of-376-382",
      "hannibal-s-italian-campaign",
      "henry-v-s-campaign-of-1415",
      "indian-campaign",
      "indian-campaign-of-1738-1739",
      "invasion-of-england",
      "invasion-of-poland",
      "italian-campaign-of-1796-1797",
      "italian-front",
      "japanese-midway-operation",
      "japanese-offensive-of-1941-1942",
      "joseon-naval-operations-of-1592",
      "joseon-naval-operations-of-1597-1598",
      "judaean-campaign-of-vespasian-and-titus",
      "judar-pasha-s-expedition-to-the-niger",
      "kumasi-campaign-of-1874",
      "kursk-and-soviet-counteroffensives",
      "leclerc-s-campaign-of-1802",
      "macedonian-front",
      "macedonian-invasion-of-persia",
      "man-singh-s-mewar-campaign-of-1576",
      "marengo-campaign",
      "mesopotamian-campaign-of-1914-1918",
      "mesopotamian-campaign-of-530",
      "mongol-expedition-to-japan-of-1281",
      "mongol-invasion-of-hungary",
      "nagashino-campaign",
      "north-african-campaign",
      "north-west-europe-campaign",
      "northwestern-campaign-of-1953-1954",
      "occupation-of-serbia",
      "overland-campaign",
      "panipat-campaign-of-1760-1761",
      "paris-insurrection-of-1795",
      "peninsular-war",
      "persian-expedition-to-the-aegean",
      "petersburg-campaign",
      "philippines-campaign-of-1944-1945",
      "port-arthur-campaign-of-1904-1905",
      "romanus-iv-s-eastern-campaign-of-1071",
      "russian-campaign-of-1812",
      "saladin-s-campaign-of-1187",
      "scipio-s-african-campaign",
      "scipio-s-spanish-campaign",
      "scott-s-campaign-of-1847",
      "sebastian-s-moroccan-expedition",
      "second-macedonian-war",
      "sekigahara-campaign",
      "selim-i-s-conquest-of-syria-and-egypt",
      "serbian-campaign-of-1914",
      "serbian-campaign-of-1915",
      "siege-of-constantinople",
      "siege-of-toulon",
      "silesian-campaign-of-1757",
      "sinai-and-palestine-campaign",
      "solomon-islands-campaign",
      "south-pacific-operations-of-1942",
      "soviet-summer-offensive-of-1944",
      "swedish-intervention-in-germany",
      "swiss-campaign-of-1799",
      "the-sultans-campaign-of-1564-1565",
      "third-crusade",
      "third-macedonian-war",
      "timur-s-anatolian-campaign",
      "toghan-s-campaign-of-1287-1288",
      "varus-s-campaign-in-germania",
      "vicksburg-campaign",
      "waikato-campaign-of-1863-1864",
      "war-in-the-north-sea",
      "war-of-actium",
      "war-of-the-fifth-coalition",
      "war-of-the-fourth-coalition",
      "war-of-the-third-coalition",
      "waterloo-campaign",
      "western-campaign-of-1862",
      "western-campaign-of-1940",
      "western-front-in-1914",
      "western-front-in-1915",
      "western-front-in-1916",
      "western-front-in-1917",
      "western-front-in-1918",
    ]));
  it("belong to existing campaigns, which carry them", () => {
    for (const [slug, d] of entries) {
      const c = campaigns.find((x) => x.slug === slug);
      expect(c, slug).toBeDefined();
      expect(c!.details).toBe(d);
      expect(c!.summary).toBe(d.summary);
    }
  });
  it("name only studied engagements of their own campaign", () => {
    for (const [slug, d] of entries)
      for (const s of d.narrative)
        for (const study of s.studies) {
          const b = battles.find((x) => x.slug === study);
          expect(b?.campaignId, `${slug}: ${study}`).toBe(slug);
          expect(
            research.some((r) => r.slug === study),
            study,
          ).toBe(true);
        }
  });
  it("mention every engagement of the campaign", () => {
    for (const [slug, d] of entries) {
      const named = d.narrative.flatMap((s) => s.studies);
      for (const b of battles.filter((x) => x.campaignId === slug))
        expect(named, `${slug}: ${b.slug}`).toContain(b.slug);
    }
  });
  it("cite valid sources, and use every source", () => {
    for (const [slug, d] of entries) {
      expect(d.narrative.length, slug).toBeGreaterThanOrEqual(4);
      expect(d.sources.length, slug).toBeGreaterThanOrEqual(3);
      expect(new Set(d.narrative.map((s) => s.title)).size).toBe(
        d.narrative.length,
      );
      const used = new Set<number>();
      for (const s of d.narrative) {
        expect(s.refs.length, `${slug}: ${s.title}`).toBeGreaterThan(0);
        for (const r of s.refs) {
          expect(d.sources[r.source], `${slug}: ${s.title}`).toBeDefined();
          used.add(r.source);
        }
      }
      expect(used.size, slug).toBe(d.sources.length);
      expect(new Set(d.sources.map((s) => s.url)).size).toBe(d.sources.length);
      for (const s of d.sources) expect(s.url).toMatch(/^https:\/\//);
    }
  });
});

describe("war bibliographies", () => {
  it("give every war page annotated, unique https sources", () => {
    const entries = Object.entries(warDetails);
    expect(entries).toHaveLength(62);
    for (const [slug, d] of entries) {
      const list = d.bibliography;
      expect(list, slug).toBeDefined();
      expect(list!.length, slug).toBeGreaterThanOrEqual(3);
      expect(new Set(list!.map((s) => s.url)).size, slug).toBe(list!.length);
      for (const s of list!) {
        expect(s.url, slug).toMatch(/^https:\/\//);
        expect(s.note.length, slug).toBeGreaterThan(40);
      }
    }
  });
});
