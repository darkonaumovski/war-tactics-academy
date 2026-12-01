import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Heading } from "../ui";
export function AboutPage() {
  return (
    <div className="page-container narrow">
      <Heading
        eyebrow="OUR METHODOLOGY"
        title="History deserves careful questions."
        description="War Tactics Academy is an independent educational project about historical decisions and their human consequences."
      />
      <article className="prose">
        <h2>Learn from history. Think like a general.</h2>
        <p>
          Our purpose is to understand what commanders could know, how
          institutions constrained them, and why decisions had consequences.
          Studying military effectiveness does not excuse conquest, slavery, war
          crimes or extremist ideology.
        </p>
        <h2>Three kinds of claim</h2>
        <p>
          <strong>Historical account:</strong> a claim grounded in the cited
          record. Ancient and retrospective narratives can still be disputed.{" "}
          <strong>Interpretation:</strong> an explanation of significance or
          reasoning. <strong>Uncertainty:</strong> a limit of the surviving
          evidence or an unresolved dispute.
        </p>
        <h2>What the maps can tell you</h2>
        <p>
          Atlas markers locate approximate areas using modern geography. Battle
          replay diagrams are conceptual schematics. Their blocks and arrows do
          not establish surveyed unit positions, force sizes or exact movement
          routes. Campaign and collection maps number engagements in date order;
          a line joining them shows that order, not the path of any army.
          Decorative maps are original illustrations.
        </p>
        <h2>Concise, referenced studies</h2>
        <p>
          Every engagement has a referenced analysis, and its sections name the
          listed sources they draw on. Collections, war pages and commander
          profiles provide orientation and identify their editorial limits; a
          profile links only the engagements its sources confirm. Dates and
          transliterations follow common modern conventions; no year zero is
          used. Figures are assessed qualitatively, without invented ratings.
        </p>
        <h2>Learning, not winning</h2>
        <p>
          Decision exercises contain historically constrained choices and
          explain trade-offs. The alternatives are counterfactual; we do not
          claim to calculate what would have happened. Lesson completion
          measures participation and stores your best quiz score, not mastery
          certification. Advanced lessons ask for a short written judgement
          instead of a quiz; their model answers are drawn only from pages on
          this site, and a strong answer can differ from them. Nothing in them
          is scored.
        </p>
        <h2>Leadership lessons</h2>
        <p>
          Each leadership lesson tests one conditional claim against a single
          career, or a single shared command, and says when it fails. A
          historian, a strategist and a psychologist read the same events
          separately; the psychological readings are always labelled as
          interpretation, state how far the research behind them reaches, and
          never diagnose anyone. Every lesson keeps the human cost in view.
          Sayings that cannot be traced to a named origin are left out, and one
          record cannot prove a rule. Where command was shared, each lesson asks
          who actually decided. Where the record was written centuries after the
          events, each lesson names the witnesses it depends on, and speeches
          composed by ancient historians are treated as their authors’ work, not
          as the speakers’ words.
        </p>
        <h2>Your reading belongs to you</h2>
        <p>
          Bookmarks, recently explored records, learning progress and written
          answers are saved in this browser. No account is required, and no
          analytics are installed. Clearing browser storage removes your
          progress, unless you have downloaded a copy from My collection.
          External source links open publisher websites with their own policies.
        </p>
        <h2>Sources and correction</h2>
        <p>
          Each detailed study links to its reading. Institutional scholarship is
          preferred where available, while ancient narratives are identified as
          such. Bibliographies are a starting point for verification, not a
          substitute for critical reading. Editorial corrections can be made
          through the project’s versioned content files.
        </p>
      </article>
      <Link className="button secondary" href="/library">
        Visit the source library <ArrowRight size={16} />
      </Link>
    </div>
  );
}
