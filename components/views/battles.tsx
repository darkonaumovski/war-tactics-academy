import Link from "next/link";
import { IntentLink } from "../intent-link";
import { ArrowUpRight, Target, MapPin, Shield, Flag, Info } from "lucide-react";
import type { Catalog, Battle } from "../../lib/types";
import { battleCatalogData } from "../../lib/projections";
import { eras } from "../../data/catalog";
import { collectionBattles, collections } from "../../data/collections";
import { Heading, SectionTitle, Breadcrumbs, Sources } from "../ui";
import { BattleCatalog } from "../catalogs";
import { BattleMap } from "../battle-map";
import { diagramFor } from "../../lib/diagrams";
import { SaveRecord } from "../persistence-ui";
import { lessonsForBattle } from "../../data/leadership";
import { media } from "../../lib/media";
import { RelatedMedia } from "../media-library";
import { commandGroups, type CommandGroups } from "../../lib/command";
import { sectionNotes, shortTitle } from "../../lib/citations";

// A section of a converted study: each sentence ends with the numbers of its
// notes, and the notes below give the source and the page or chapter.
function CitedText({
  sentences,
  sources,
  id,
}: {
  sentences: NonNullable<
    NonNullable<Battle["research"]>["sections"][number]["sentences"]
  >;
  sources: NonNullable<Battle["research"]>["sources"];
  id: string;
}) {
  const { notes, marks } = sectionNotes(sentences);
  return (
    <>
      <p className="cited-text">
        {sentences.map((x, i) => (
          <span key={i}>
            {i > 0 && " "}
            {x.text}
            <sup className="note-marks">
              {marks[i].map((n, j) => (
                <span key={n}>
                  {j > 0 && ","}
                  <a
                    href={`#${id}-note-${n}`}
                    id={
                      i === marks.findIndex((m) => m.includes(n))
                        ? `${id}-ref-${n}`
                        : undefined
                    }
                    aria-label={`Note ${n}`}
                  >
                    {n}
                  </a>
                </span>
              ))}
            </sup>
          </span>
        ))}
      </p>
      <ol className="section-notes" aria-label="Notes">
        {notes.map(({ n, ref }) => {
          const source = sources[ref.source];
          return (
            <li key={n} id={`${id}-note-${n}`} value={n}>
              <a href={`#source-${ref.source + 1}`} title={source.title}>
                [{ref.source + 1}] {shortTitle(source)}
              </a>
              {ref.locator && `, ${ref.locator}`}
            </li>
          );
        })}
      </ol>
    </>
  );
}
const noProfile =
  "No profile yet for the commanders of this engagement; the study names them.";
export function BattlesPage({ c }: { c: Catalog }) {
  return (
    <div className="page-container">
      <Heading
        eyebrow="THE HISTORICAL RECORD / 01"
        title="The Battle Atlas"
        description="From the plains of Marathon to the Pacific. Explore the terrain, decisions and consequences behind history’s pivotal engagements."
      />
      <BattleCatalog c={battleCatalogData(c, collections)} />
    </div>
  );
}
export function BattlePage({ battle: b, c }: { battle: Battle; c: Catalog }) {
  const commanders = c.commanders.filter((x) => x.battleSlugs.includes(b.slug));
  const command = commandGroups(b, c.commanders);
  const war = c.wars.find((x) => x.slug === b.warId)!;
  const campaign = c.campaigns.find((x) => x.slug === b.campaignId)!;
  const related = media.filter((m) => m.battleSlugs.includes(b.slug));
  const mediaSection = related.length > 0 && (
    <section className="battle-media" aria-label="Maps, images and film">
      <SectionTitle number="◫" title="Maps, images and film" />
      <p className="muted">
        Historical maps, objects and official films linked to this engagement,
        each with its source, date and terms of use. None is a reconstruction by
        the academy.
      </p>
      <RelatedMedia
        items={related}
        labels={Object.fromEntries(
          [...c.battles, ...c.commanders].map((x) => [x.slug, x.name]),
        )}
        current={b.slug}
      />
    </section>
  );
  return (
    <div className="page-container battle-detail">
      <Breadcrumbs
        items={[{ name: "Battle Atlas", href: "/battles" }, { name: b.name }]}
      />
      <div className="detail-heading">
        <Heading
          eyebrow={`${b.date} / ${b.kind.toUpperCase()} / ${b.region.toUpperCase()}`}
          title={b.name}
          description={b.summary}
        />
        <SaveRecord
          record={{ href: `/battles/${b.slug}`, title: b.name, kind: b.kind }}
        />
      </div>
      <div className="detail-facts">
        <span>
          <MapPin size={16} />
          {b.location}
        </span>
        <span>
          <Flag size={16} />
          <Link href={`/wars/${war.slug}`}>{war.name}</Link>
        </span>
        <span>
          <Shield size={16} />
          {b.outcome}
        </span>
      </div>
      <div className="related-bar">
        <span>CAMPAIGN</span>
        <Link href={`/campaigns/${campaign.slug}`}>
          {campaign.name} <ArrowUpRight size={14} />
        </Link>
        <span>ERA</span>
        <IntentLink href={`/battles?era=${b.eraId}`}>
          {eras.find((e) => e.id === b.eraId)?.name}
        </IntentLink>
      </div>
      {b.research ? (
        <>
          <BattleMap battle={b} diagram={diagramFor(b.slug)} />
          <div className="article-layout">
            <article>
              <span className="eyebrow">READING THE BATTLE</span>
              <h2>Beyond the outcome</h2>
              {b.research.sections.map((s, i) => (
                <section className="analysis-section" key={s.title}>
                  <div className="analysis-heading">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <h3>{s.title}</h3>
                    <span className={`evidence ${s.evidence}`}>
                      {s.evidence === "fact"
                        ? "Historical account"
                        : s.evidence === "interpretation"
                          ? "Interpretation"
                          : "Uncertainty"}
                    </span>
                  </div>
                  {s.sentences ? (
                    <CitedText
                      sentences={s.sentences}
                      sources={b.research!.sources}
                      id={`s${i + 1}`}
                    />
                  ) : (
                    <p>{s.text}</p>
                  )}
                  {!s.sentences && !!s.refs?.length && (
                    <p className="section-refs">
                      <span>Draws on</span>
                      {s.refs.map((r) => {
                        const source = b.research!.sources[r.source];
                        return (
                          <a
                            key={`${r.source}-${r.locator ?? ""}`}
                            href={`#source-${r.source + 1}`}
                            title={source.title}
                          >
                            [{r.source + 1}] {source.publisher}
                            {r.locator && `, ${r.locator}`}
                          </a>
                        );
                      })}
                    </p>
                  )}
                </section>
              ))}
            </article>
            <aside className="study-aside">
              <h3>At a glance</h3>
              <dl>
                <dt>Participants</dt>
                <dd>{b.factions.join(" / ")}</dd>
                <dt>Forces & losses</dt>
                <dd>
                  Not quantified in this edition. Estimates vary; consult the
                  cited sources.
                </dd>
                <dt>Study lens</dt>
                <dd>{b.topic}</dd>
                <dt>Geography</dt>
                <dd>
                  Atlas marker is approximate. Replay diagrams are schematic.
                </dd>
              </dl>
              <h3>Commanders in context</h3>
              <CommandList command={command} />
              {!commanders.length && <p>{noProfile}</p>}
              <Link className="text-link" href="#sources">
                Read the sources ↓
              </Link>
              <IntentLink
                className="text-link"
                href={`/atlas?battle=${b.slug}`}
              >
                Locate this engagement in the atlas →
              </IntentLink>
              {collections
                .filter((k) => collectionBattles(k, [b]).length)
                .map((k) => (
                  <Link
                    className="text-link"
                    key={k.slug}
                    href={`/collections/${k.slug}`}
                  >
                    Part of the collection {k.title} →
                  </Link>
                ))}
              {lessonsForBattle(b.slug).length > 0 && (
                <h3>Leadership lessons</h3>
              )}
              {lessonsForBattle(b.slug).map(({ volume, lesson }) => (
                <Link
                  className="text-link"
                  key={`${volume.commanderSlug}/${lesson.slug}`}
                  href={`/leadership/${volume.commanderSlug}/${lesson.slug}`}
                >
                  {lesson.title} →
                </Link>
              ))}
              {c.scenarios
                .filter((s) => s.battleSlug === b.slug)
                .map((s) => (
                  <Link
                    className="aside-challenge"
                    key={s.slug}
                    href={`/simulator/${s.slug}`}
                  >
                    <Target size={23} />
                    <span>
                      ENTER THE DECISION ROOM<strong>{s.title}</strong>
                    </span>
                  </Link>
                ))}
            </aside>
          </div>
          {!!b.research.perspectives?.length && (
            <section className="perspectives">
              <SectionTitle number="↔" title="The commander’s perspective" />
              <p className="muted">
                Historian-reconstructed reasoning, not invented private thoughts
                or direct quotations. Read alongside the sources. Force
                descriptions are qualitative; ancient and modern estimates of
                numbers differ.
              </p>
              <div className="perspective-grid">
                {b.research.perspectives.map((p) => (
                  <article key={p.name}>
                    <span className="eyebrow">COMMAND PERSPECTIVE</span>
                    <h3>{p.name}</h3>
                    {(
                      [
                        ["Objective", "objective"],
                        ["Available information", "known"],
                        ["Principal uncertainty", "uncertainty"],
                        ["Operational constraints", "constraints"],
                        ["Available forces", "forces"],
                        ["Terrain considerations", "terrain"],
                        ["Logistics", "logistics"],
                        ["Historical decisions", "decision"],
                        ["Outcome & retrospective interpretation", "outcome"],
                      ] as const
                    )
                      .filter(([, key]) => p[key])
                      .map(([label, key]) => (
                        <div key={key}>
                          <h4>{label}</h4>
                          <p>{p[key]}</p>
                        </div>
                      ))}
                  </article>
                ))}
              </div>
            </section>
          )}
          {mediaSection}
          <Sources sources={b.research.sources} />
        </>
      ) : (
        <>
          <div className="catalog-notice">
            <Info />
            <div>
              <h2>A catalog introduction</h2>
              <p>
                This entry provides orientation. A detailed source review, phase
                reconstruction and opposing perspectives have not yet been
                prepared. No troop movements or precise force estimates are
                inferred.
              </p>
            </div>
          </div>
          <div className="two-columns">
            <section>
              <h2>Historical context</h2>
              <p>{war.summary}</p>
              <p>{war.causes}</p>
              <h3>Outcome</h3>
              <p>
                {b.outcome}. {war.consequences}
              </p>
            </section>
            <section>
              <h2>Related commanders</h2>
              {commanders.length ? (
                <div className="related-command">
                  <CommandList command={command} />
                </div>
              ) : (
                <p>{noProfile}</p>
              )}
              <IntentLink
                className="text-link"
                href={`/atlas?battle=${b.slug}`}
              >
                Locate this engagement in the atlas →
              </IntentLink>
            </section>
          </div>
          {mediaSection}
          <p className="editorial-note">
            Editorial status: introductory catalog summary. Consult the linked
            commander readings where available; this entry is not presented as a
            fully referenced battle analysis.
          </p>
        </>
      )}
    </div>
  );
}

// The linked profiles grouped by side, each with its recorded part; profiles
// whose part is not yet recorded follow under "Also linked".
function CommandList({ command }: { command: CommandGroups }) {
  const link = (x: CommandGroups["unplaced"][number], role?: string) => (
    <Link key={x.slug} href={`/commanders/${x.slug}`}>
      <span className="command-name">
        {x.name}
        {role && <small>{role}</small>}
      </span>
      <ArrowUpRight size={15} />
    </Link>
  );
  return (
    <>
      {command.sides.map((s) => [
        <p className="command-side" key={s.faction}>
          {s.faction}
        </p>,
        ...s.entries.map((e) => link(e.commander, e.role)),
      ])}
      {!!command.sides.length && !!command.unplaced.length && (
        <p className="command-side">Also linked</p>
      )}
      {command.unplaced.map((x) => link(x))}
    </>
  );
}
