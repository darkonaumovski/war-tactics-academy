import { z } from "zod";
export const sourceSchema = z.object({
  title: z.string().min(1),
  url: z.url().refine((v) => v.startsWith("https://")),
  publisher: z.string(),
  kind: z.enum(["primary", "official", "scholarship", "reference"]).optional(),
});
// A source that was read, with a note on what it covers and its limits.
export const bibliographyEntrySchema = sourceSchema.extend({
  note: z.string().min(40),
});
const sectionRefSchema = z.object({
  source: z.number().int().nonnegative(),
  locator: z.string().min(1).optional(),
});
// A study section: either one text with section-level refs, or, in a study
// converted to sentence-level citations (docs/CITATION_SCAN.md), sentences that
// each carry their own refs. The text and refs are then derived from them.
const studySectionSchema = z
  .object({
    title: z.string(),
    text: z.string().optional(),
    evidence: z.enum(["fact", "interpretation", "uncertainty"]),
    refs: z.array(sectionRefSchema).min(1).optional(),
    sentences: z
      .array(
        z.object({
          text: z.string().min(1),
          refs: z.array(sectionRefSchema).min(1),
        }),
      )
      .min(1)
      .optional(),
  })
  .refine((s) => (s.text === undefined) !== (s.sentences === undefined), {
    message: "a section has either text or sentences",
  })
  .transform((s) => {
    if (!s.sentences) return { ...s, text: s.text! };
    const seen = new Set<string>();
    const refs = s.sentences
      .flatMap((x) => x.refs)
      .filter((r) => {
        const k = `${r.source}|${r.locator ?? ""}`;
        return !seen.has(k) && !!seen.add(k);
      });
    return {
      ...s,
      text: s.sentences.map((x) => x.text).join(" "),
      refs,
    };
  });
const chronologySchema = z
  .array(z.object({ date: z.string().min(1), event: z.string().min(1) }))
  .min(1);
export const researchSchema = z.array(
  z.object({
    slug: z.string(),
    sources: z.array(sourceSchema).min(1),
    sections: z.array(studySectionSchema).min(14),
    phases: z
      .array(
        z.object({
          title: z.string(),
          time: z.string(),
          description: z.string(),
        }),
      )
      .min(4),
    perspectives: z
      .array(
        z.object({
          name: z.string(),
          objective: z.string(),
          known: z.string(),
          uncertainty: z.string(),
          constraints: z.string(),
          decision: z.string(),
          forces: z.string().min(1).optional(),
          terrain: z.string().min(1).optional(),
          logistics: z.string().min(1).optional(),
          outcome: z.string().min(1).optional(),
        }),
      )
      .optional(),
  }),
);
export const commanderSchema = z.array(
  z
    .object({
      slug: z.string(),
      name: z.string(),
      years: z.string(),
      state: z.string(),
      eraId: z.string(),
      role: z.string(),
      summary: z.string(),
      approach: z.string(),
      strength: z.string(),
      limitation: z.string(),
      legacy: z.string(),
      battleSlugs: z.array(z.string()),
      source: sourceSchema,
      bibliography: z.array(bibliographyEntrySchema).min(3).optional(),
      editorialStatus: z.string().optional(),
      details: z
        .object({
          category: z.enum([
            "Ruler-commander",
            "Field commander",
            "Naval commander",
            "Staff planner",
            "Coalition and theater commander",
          ]),
          titles: z.string().min(1),
          principalCommands: z.array(z.string().min(1)).min(1),
          timeline: chronologySchema.min(4),
          notableDecision: z.string().min(1),
          setback: z.string().min(1),
        })
        .optional(),
    })
    // A profile bibliography lists each source once and includes the linked one.
    .refine(
      (c) =>
        !c.bibliography ||
        (new Set(c.bibliography.map((s) => s.url)).size ===
          c.bibliography.length &&
          c.bibliography.some((s) => s.url === c.source.url)),
      "Profile bibliography must list unique sources, including the linked one",
    ),
);
export const warDetailsSchema = z.record(
  z.string(),
  z.object({
    participants: z.array(z.string().min(1)).min(2),
    geography: z.string().min(1),
    developments: chronologySchema.min(3),
  }),
);
const questionSchema = z
  .object({
    prompt: z.string().min(1),
    choices: z.array(z.string().min(1)).min(2),
    answer: z.number().int().nonnegative(),
    explanation: z.string().min(1),
  })
  .refine((q) => q.answer < q.choices.length, "Answer index out of range");
const sourceCheckSchema = z.object({
  question: z.string().min(1),
  witnesses: z
    .array(z.object({ label: z.string().min(1), claim: z.string().min(1) }))
    .min(2),
  prompt: z.string().min(1),
  options: z
    .array(
      z.object({
        text: z.string().min(1),
        feedback: z.string().min(1),
        best: z.boolean().optional(),
      }),
    )
    .min(2),
  campaignSlug: z.string().min(1).optional(),
  battleSlug: z.string().min(1).optional(),
});
const refSchema = z.object({
  source: z.number().int().nonnegative(),
  locator: z.string().min(1).optional(),
});
const leadershipReadingSchema = z.object({
  text: z.string().min(1),
  evidence: z.enum(["fact", "interpretation", "uncertainty"]),
  refs: z.array(refSchema).min(1),
});
// A lesson's claim must carry its scope; one career cannot prove a rule.
const conditionalClaim =
  /\b(when|where|if|unless|once|while|the more|the higher)\b/i;
// Sayings not yet traced to a text, and labels and popular findings the
// editorial rules exclude. Remove a saying only after recording its origin in
// docs/SOURCE_AUDIT.md.
const excludedInLessons: [RegExp, string][] = [
  [/marches on its stomach/i, "untraced saying"],
  [/interrupt your enemy/i, "untraced saying"],
  [/lucky generals/i, "untraced saying"],
  [/lies agreed upon/i, "untraced saying"],
  [/impossible is not french/i, "untraced saying"],
  [/army of sheep|sheep led by a lion/i, "untraced saying"],
  [/centre (is )?giving way|situation excellent/i, "untraced saying"],
  [/tout le monde à la bataille|everyone to (the )?battle/i, "untraced saying"],
  [/playing fields|here that the battle of waterloo/i, "untraced saying"],
  [/hard pounding/i, "untraced saying"],
  [/up,? guards,? and at/i, "untraced saying"],
  [/frighten me/i, "untraced saying"],
  [/publish and be damned/i, "untraced saying"],
  [/next to a battle lost|melancholy as a battle won/i, "untraced saying"],
  [/campaigns? of ropes?|harness of leather|tied a knot/i, "untraced saying"],
  [/thin red line/i, "anachronistic phrase"],
  [/et tu,? brute/i, "literary invention"],
  [/alea iacta est/i, "untraced word order"],
  [/wife (must|should) be above suspicion/i, "popular form of a saying"],
  [/fortune favou?rs the (bold|brave)/i, "misattributed saying"],
  [
    /(find|make) a way,? or (make|find) one|viam inveniam aut faciam/i,
    "untraced saying",
  ],
  [/hannibal (ad|ante) portas/i, "later proverb"],
  [/carthago delenda|delenda est carthago/i, "later Latin form"],
  [/duty is the sublimest word/i, "forged letter"],
  [/war is (all )?hell/i, "later speech, not a saying of the war"],
  [/propose to fight it out/i, "misquotation: Grant wrote “purpose”"],
  [/well that war is so terrible/i, "later form of Cooke’s report"],
  [/it[’']?s all my fault/i, "later form of Fremantle’s report"],
  [
    /^(?![\s\S]*edmonds)[\s\S]*tell them of us/i,
    "Kohima Epitaph without its author",
  ],
  [/leadership is (just )?plain you/i, "untraced saying"],
  [/\bjaps?\b/i, "wartime slur"],
  [/no (more )?worlds (left )?to conquer/i, "distorted saying"],
  [
    /^(?![\s\S]*(yi bun|record of conduct))[\s\S]*(still|yet) (have|has|had) twelve/i,
    "the twelve ships without Yi Bun’s Record of Conduct",
  ],
  [
    /\b(twenty-three|23)\s+(battles|victories|engagements|sea battles)\b/i,
    "untraced count",
  ],
  [
    /^(?![\s\S]*ballard)[\s\S]*never (lost a (battle|sea battle|fight)|knew defeat)/i,
    "untraced claim without Ballard",
  ],
  [
    /^(?![\s\S]*britannica)[\s\S]*first ironclad/i,
    "turtle ship as the first ironclad without Britannica",
  ],
  [/t[oō]g[oō][^.]{0,160}\b(yi|nelson)\b/i, "untraced anecdote"],
  [
    /^(?![\s\S]*(dunn-pattison|saying))[\s\S]*baton in (his|their|every|each) knapsack/i,
    "the knapsack saying without Dunn-Pattison",
  ],
  [
    /^(?![\s\S]*dunn-pattison)[\s\S]*(merely a civil distinction|one of fourteen|fourteen of us)/i,
    "unreferenced quotation without Dunn-Pattison",
  ],
  [
    /^(?![\s\S]*dunn-pattison)[\s\S]*(\bney\b[^.]{0,80}bravest of the brave|bravest of the brave[^.]{0,80}\bney\b)/i,
    "Ney's sobriquet without Dunn-Pattison",
  ],
  [
    /spoil(t|ed) child of victory[^.]{0,200}st\.? helena|st\.? helena[^.]{0,200}spoil(t|ed) child of victory/i,
    "the spoilt child of victory as a St Helena verdict",
  ],
  [/aim (at|for) my heart|straight at the heart/i, "untraced last words"],
  [/\bragus(er|ade)\b|\biron marshal\b/i, "untraced nickname"],
  [
    /^(?![\s\S]*britannica)[\s\S]*the greatest (of (napoleon['’]s |the )?)?marshals?\b/i,
    "a ranking of the marshals without the Britannica",
  ],
  [
    /narcissis|psychopath|sociopath|megalomania|bipolar|alcoholi(c|sm)|paranoi(a|d)|dark triad/i,
    "psychiatric label",
  ],
  [
    /ego depletion|power pos(e|ing)|myers.briggs|10,000.hour|dunning.kruger|yerkes.dodson/i,
    "excluded claim",
  ],
  [/\b\d[\d,]*\s+(dead|killed|casualties|wounded)\b/i, "casualty figure"],
];
const leadershipLessonSchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    title: z.string().min(1),
    part: z.string().min(1),
    themes: z
      .array(
        z.enum([
          "judgement",
          "motivation",
          "communication",
          "organisation",
          "adaptation",
          "restraint",
          "succession",
          "ethics",
        ]),
      )
      .min(1),
    claim: z
      .string()
      .regex(conditionalClaim, "A claim must state when it applies"),
    inBrief: z
      .object({ strength: z.string().min(1), shadow: z.string().min(1) })
      .optional(),
    moment: leadershipReadingSchema,
    episodes: z
      .array(
        leadershipReadingSchema.extend({
          title: z.string().min(1),
          battleSlugs: z.array(z.string()),
          campaignSlugs: z.array(z.string()).optional(),
        }),
      )
      .min(2)
      .max(4),
    witnesses: z
      .array(
        z.object({
          who: z.string().min(1),
          stake: z.string().min(1),
          says: z.string().min(1),
          refs: z.array(refSchema).min(1),
        }),
      )
      .min(2),
    strategist: z.array(leadershipReadingSchema).min(1),
    psychologist: z
      .array(
        z
          .object({
            text: z.string().min(1),
            evidence: z.literal("interpretation"),
            refs: z.array(refSchema),
            mechanism: z.string().min(1),
            base: z.enum([
              "meta-analysis",
              "review",
              "single study",
              "theory",
              "contested",
              "none",
            ]),
            limit: z.string().min(1),
          })
          .refine(
            (p) => p.base === "none" || p.refs.length > 0,
            "A psychological reading needs a read source",
          ),
      )
      .min(1)
      .max(2),
    shadow: leadershipReadingSchema.extend({
      battleSlugs: z.array(z.string()).optional(),
    }),
    people: z.array(z.string().min(1)).min(1).optional(),
    counterCase: leadershipReadingSchema.extend({
      commanderSlug: z.string().min(1).optional(),
      battleSlugs: z.array(z.string()),
    }),
    cost: leadershipReadingSchema.optional(),
    transfer: z.object({
      holdsWhen: z.array(z.string().min(1)).min(1),
      failsWhen: z.array(z.string().min(1)).min(1),
      questions: z.array(z.string().min(1)).length(3),
    }),
    bearsOn: z.string().min(1),
    questions: z.array(questionSchema).min(3),
    sourceCheck: sourceCheckSchema.optional(),
    seminar: z.object({
      prompt: z.string().min(1),
      guidance: z.string().min(1),
    }),
    sources: z.array(sourceSchema).min(2),
  })
  .superRefine((lesson, ctx) => {
    const blocks: { refs: { source: number }[] }[] = [
      lesson.moment,
      ...lesson.episodes,
      ...lesson.witnesses,
      ...lesson.strategist,
      ...lesson.psychologist,
      lesson.shadow,
      lesson.counterCase,
      ...(lesson.cost ? [lesson.cost] : []),
    ];
    for (const ref of blocks.flatMap((b) => b.refs))
      if (ref.source >= lesson.sources.length)
        ctx.addIssue({
          code: "custom",
          message: `Reference ${ref.source} is out of range in ${lesson.slug}`,
        });
    // Source titles may legitimately name a disorder or a study; prose may not.
    const prose = JSON.stringify({ ...lesson, sources: [] });
    for (const [pattern, reason] of excludedInLessons)
      if (pattern.test(prose))
        ctx.addIssue({
          code: "custom",
          message: `${reason} in ${lesson.slug}: ${pattern}`,
        });
    if (
      !lesson.episodes.some(
        (e) => e.battleSlugs.length || e.campaignSlugs?.length,
      )
    )
      ctx.addIssue({
        code: "custom",
        message: `${lesson.slug} must link at least one study or campaign`,
      });
  });
export const leadershipVolumeSchema = z
  .object({
    commanderSlug: z.string().min(1),
    alsoCommanderSlugs: z.array(z.string().min(1)).min(1).optional(),
    title: z.string().min(1),
    summary: z.string().min(1),
    introduction: z.string().min(1),
    question: z.string().min(1),
    parts: z.array(z.string().min(1)).min(1),
    lessons: z.array(leadershipLessonSchema),
    inProgress: z.string().min(1).optional(),
  })
  .superRefine((volume, ctx) => {
    const slugs = volume.lessons.map((l) => l.slug);
    if (new Set(slugs).size !== slugs.length)
      ctx.addIssue({ code: "custom", message: "Duplicate lesson slug" });
    const commanders = [
      volume.commanderSlug,
      ...(volume.alsoCommanderSlugs ?? []),
    ];
    if (new Set(commanders).size !== commanders.length)
      ctx.addIssue({ code: "custom", message: "A commander is listed twice" });
    for (const lesson of volume.lessons)
      if (!volume.parts.includes(lesson.part))
        ctx.addIssue({
          code: "custom",
          message: `${lesson.slug} names an unknown part: ${lesson.part}`,
        });
  });
export const leadershipProblemSchema = z
  .object({
    slug: z.string().regex(/^[a-z0-9-]+$/),
    title: z.string().min(1),
    question: z.string().min(1),
    lessons: z
      .array(
        z.object({
          volume: z.string().min(1),
          slugs: z.array(z.string().min(1)).min(1),
        }),
      )
      .min(2),
    note: z.string().min(1),
  })
  .superRefine((problem, ctx) => {
    const volumes = problem.lessons.map((x) => x.volume);
    if (new Set(volumes).size !== volumes.length)
      ctx.addIssue({ code: "custom", message: "A volume is listed twice" });
    for (const { volume, slugs } of problem.lessons)
      if (new Set(slugs).size !== slugs.length)
        ctx.addIssue({
          code: "custom",
          message: `${problem.slug} lists a ${volume} lesson twice`,
        });
  });
// A path on this site (without the base path), as advanced lessons link to it.
const sitePath = z
  .string()
  .regex(
    /^\/(battles|campaigns|wars|commanders|leadership|simulator)\/[a-z0-9/-]+(#[a-z0-9-]+)?$/,
  );
export const courseSchema = z.array(
  z
    .object({
      slug: z.string(),
      title: z.string().min(1),
      level: z.string(),
      description: z.string().min(1),
      lessons: z
        .array(
          z.object({
            slug: z.string(),
            title: z.string().min(1),
            objectives: z.array(z.string()).min(1),
            paragraphs: z.array(z.string()).min(3),
            battleSlugs: z.array(z.string()),
            questions: z.array(questionSchema),
            sources: z.array(sourceSchema).optional(),
            diagram: z.array(z.string().min(1)).min(2).optional(),
            seminar: z
              .object({
                prompt: z.string().min(1),
                guidance: z.string().min(1),
              })
              .optional(),
            sourceCheck: sourceCheckSchema.optional(),
            readings: z
              .array(
                z.object({
                  href: sitePath,
                  title: z.string().min(1),
                  lookFor: z.string().min(1),
                }),
              )
              .min(2)
              .optional(),
            decisions: z
              .array(
                z.object({
                  slug: z.string().min(1),
                  before: z.string().min(1),
                  after: z.string().min(1),
                  lesson: z.object({
                    href: sitePath,
                    title: z.string().min(1),
                  }),
                }),
              )
              .min(1)
              .optional(),
            response: z
              .object({
                prompt: z.string().min(1),
                guidance: z.string().min(1),
                model: z.array(z.string().min(1)).min(1),
                modelFrom: z
                  .array(z.object({ href: sitePath, title: z.string().min(1) }))
                  .min(1),
                criteria: z.array(z.string().min(1)).min(3).max(5),
              })
              .optional(),
          }),
        )
        .min(1),
    })
    .superRefine((course, ctx) => {
      const advanced = course.level === "Advanced";
      for (const l of course.lessons) {
        // Advanced lessons replace the quiz with readings and a written answer;
        // the other courses keep their quizzes and have neither.
        if (advanced && (!l.response || !l.readings || l.questions.length))
          ctx.addIssue({
            code: "custom",
            message: `${course.slug}/${l.slug}: an advanced lesson needs readings and a response, and no quiz`,
          });
        if (
          !advanced &&
          (l.response || l.readings || l.decisions || !l.questions.length)
        )
          ctx.addIssue({
            code: "custom",
            message: `${course.slug}/${l.slug}: only advanced lessons replace the quiz`,
          });
      }
    }),
);
