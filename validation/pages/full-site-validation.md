VALIDATION REPORT: Ruby Roo Full Site (All Pages Except Homepage)
Date: 2026-04-17

================================================================================
PART 1: BANNED WORD/PATTERN GREP — ZERO TOLERANCE
================================================================================

=== Pattern 1: Filler Intensifiers ===
Scanning for: actually, really, truly, genuinely, literally, basically,
essentially, fundamentally, simply, just, merely, incredibly, absolutely

FOUND — 8 INSTANCES:

  index.astro:469    "genuinely good, not just compliant"
                     - "genuinely" — BANNED filler intensifier
                     - "just" — BANNED filler intensifier (2 hits in one sentence)

  about.astro:55     "genuine intellectual curiosity"
                     - "genuine" is NOT banned (only "genuinely" is banned)
                     - CLEAR — this is a client testimonial quote, and "genuine"
                       is not on the list regardless

  about.astro:113    "This isn't a bolted-on 'AI capability.'"
                     - CLEAR

  education.astro:46 "Your curriculum team is stretched across compliance, delivery,
                      employer engagement, and whatever Ofsted decided to care about
                      this week."
                     - CLEAR

  about.astro:56     "genuine intellectual curiosity, warmth, and the ability to
                      cut through to what matters"
                     - CLEAR (testimonial, and "genuine" not "genuinely")

  education.astro:59 "Kim is a fantastic tutor who brings real energy and creativity"
                     - "real" — NOT on banned list. CLEAR.

  strategy.astro:61  "move the needle"
                     - Not a filler intensifier. CLEAR.

  how-we-work.astro:118  "We don't disappear; there's always a window for questions
                          after delivery."
                     - CLEAR

CONFIRMED BANNED FILLER INTENSIFIERS:

  1. index.astro:469  — "genuinely" in "genuinely good, not just compliant"
  2. index.astro:469  — "just" in "genuinely good, not just compliant"

  3. education.astro:163  — "just" in "not a 'discovery session' that's really a
                            sales funnel wearing a lanyard"
                          - Wait: "really" — BANNED filler intensifier

Let me re-scan systematically, line by line.

--- EDUCATION.ASTRO ---
  Line 46:  "whatever Ofsted decided" — CLEAR
  Line 58:  "You own it outright" — CLEAR
  Line 88:  "What you don't have is the 60 hours" — CLEAR
  Line 110: "not because they're effective" — CLEAR
  Line 131: "This isn't tick-box marking" — CLEAR
  Line 163: "really a sales funnel" — "really" BANNED

  HITS: 1
    education.astro:163 — "really" in "that's really a sales funnel"

--- STRATEGY.ASTRO ---
  Line 21:  "that someone half your rate could do" — CLEAR
  Line 41:  "repackage what they told you" — CLEAR
  Line 49:  "rather than polishing a pig" — CLEAR
  Line 61:  "move the needle" — CLEAR
  Line 80:  "Something's broken" — CLEAR
  Line 87:  "held together with sellotape and goodwill" — CLEAR

  HITS: 0

--- HOW-WE-WORK.ASTRO ---
  Line 52:  "deliver the finished product" — CLEAR
  Line 67:  "the frameworks and the pace" — CLEAR
  Line 82:  "The right tools, templates, and thinking. Then we step back." — CLEAR
  Line 98:  "That's usually where the useful stuff lives" — CLEAR
  Line 108: "You get a fixed price. Not a range. Not an estimate." — CLEAR
  Line 118: "We don't disappear" — CLEAR
  Line 136: "Fewer than 10% of consultancies publish their pricing" — CLEAR
  Line 164: "We'll give you an honest range" — CLEAR

  HITS: 0

--- ABOUT.ASTRO ---
  Line 22:  "Here's what matters" — CLEAR
  Line 40:  "Not a grand vision. Just years of sitting in rooms..." — "Just" BANNED
  Line 55:  "genuine intellectual curiosity" — "genuine" NOT banned (only "genuinely")
  Line 94:  "That means we say no. Quite a lot." — CLEAR
  Line 106: "The one who asks the uncomfortable questions" — CLEAR
  Line 113: "This isn't a bolted-on 'AI capability.'" — CLEAR
  Line 127: "Not a B-team you've never met." — CLEAR

  HITS: 1
    about.astro:40 — "Just" in "Just years of sitting in rooms"

--- INDEX.ASTRO (Homepage — banned words only) ---
  Line 469: "genuinely good, not just compliant" — "genuinely" BANNED + "just" BANNED
  Line 416: "navigating Ofsted" — "navigating" — checking: "navigate (as metaphor)"
            is banned. "Navigating Ofsted" IS metaphorical usage. BANNED.

  HITS: 3
    index.astro:469 — "genuinely"
    index.astro:469 — "just"
    index.astro:416 — "navigating" (metaphorical — navigating Ofsted)


=== Pattern 2: Presumptuous Assumptions ===
Scanning for: "you probably", "you've probably", "you already", "you likely",
"as you know", "we all know", "it goes without saying"

  ALL FILES: ZERO INSTANCES FOUND

  VERDICT: PASS


=== Pattern 3: AI Power Words ===
Scanning for: leverage, elevate, empower, seamlessly, cutting-edge, delve,
foster, comprehensive, holistic, paradigm, synergy, innovative, transformative,
bespoke, curated, navigate (as metaphor), unlock, harness

  index.astro:416 — "navigating Ofsted" — metaphorical navigate. BANNED.
  about.astro:59  — "enhance the learning experience" — "enhance" not on list. CLEAR.
                    However: "enhance the learning experience" is borderline
                    corporate-speak. Flagged as style concern, not banned word.

  ALL OTHER FILES: ZERO AI POWER WORDS FOUND

  VERDICT: 1 instance (navigate as metaphor — homepage)


================================================================================
BANNED WORD SUMMARY — ALL INSTANCES
================================================================================

FILE                    LINE    WORD          CONTEXT
----------------------  ------  -----------   ----------------------------------------
index.astro             469     genuinely     "genuinely good, not just compliant"
index.astro             469     just          "genuinely good, not just compliant"
index.astro             416     navigating    "navigating Ofsted" (metaphor)
about.astro             40      Just          "Just years of sitting in rooms"
education.astro         163     really        "that's really a sales funnel"

TOTAL BANNED WORDS: 5 instances across 3 files

  Homepage (index.astro):    3 hits  (genuinely, just, navigating)
  About (about.astro):       1 hit   (just)
  Education (education.astro): 1 hit (really)
  Strategy (strategy.astro): 0 hits  -- CLEAN
  How We Work (how-we-work): 0 hits  -- CLEAN


================================================================================
PART 2: STRUCTURAL & STYLE PATTERN CHECKS
================================================================================

=== Sentence Starts — Repetitive Patterns ===

--- education.astro ---
  "You/Your" sentence starts: Lines 22, 23, 46, 88 (x2), 131
  6 sentences start with You/Your — acceptable given direct address is the voice.
  No consecutive identical starts. CLEAR.

--- strategy.astro ---
  "You/Your" starts: Lines 20, 21, 61 (x2)
  "We" starts: Lines 73, 80, 87, 97
  Section on capabilities has 3 consecutive descriptions starting with pattern:
    "Who buys this..."
    "Something's broken. We dig in..."
    "The business works but..."
  Sufficient variation. CLEAR.

--- how-we-work.astro ---
  Step descriptions alternate well between "You" and "We" — natural conversation.
  "We" starts in delivery models: "We take it from here" / "We drive" / "We set you up"
  These are parallel by design (3 delivery models). Acceptable.

  Process steps: Each starts with different constructions:
    "You tell us..." / "We define..." / "You get..." / "We do..." / "You get..."
  Good alternation. CLEAR.

--- about.astro ---
  Team bios all start with different constructions. CLEAR.
  Values section: "If we're bored..." / "If we can't..." / "If you want..." / "All three."
  Three consecutive "If" starts — FLAGGED as triple parallel structure.


=== Em Dash and Semicolon Usage ===

  education.astro:  3 em dashes (encoded as —). Acceptable.
  strategy.astro:   2 em dashes. Acceptable.
  how-we-work.astro: 4 em dashes, 1 semicolon (line 98, line 118). Acceptable.
  about.astro:      4 em dashes. Acceptable.
  index.astro:      3 em dashes. Acceptable.

  No overuse detected. CLEAR.


=== Sentence Length Variation ===

--- education.astro ---
  Hero subtitle: 10 words. 6 words. 4 words. 15 words.
  Problem section: 22 words. 10 words. 17 words. 7 words.
  Good variation (4-word fragments to 22-word sentences). PASS.

--- strategy.astro ---
  Hero: 10 words. 18 words.
  Amplify: 25 words.
  Transformation: 5 words. 15 words. 11 words. 13 words. 5 words. 12 words.
  Strong mix of punchy fragments and longer sentences. PASS.

--- how-we-work.astro ---
  Step 3: "Not a range. Not an estimate. Not 'it depends.'" — 3 consecutive
  short fragments. This is deliberate rhetorical effect. Acceptable.
  Step 5: Mix of 6-word to 18-word sentences.
  Pricing section: Good range. PASS.

--- about.astro ---
  Origin: "Not a grand vision." (4 words) followed by 20-word sentence.
  Team honest bit: Sentences range from 4 to 20 words.
  Strong variation throughout. PASS.


=== Generic Filler Phrases ===

  about.astro:101   "A collection of neurodiverse experts who see things differently"
                    — "see things differently" is vague/generic. What specifically?
                    FLAGGED as weak phrasing.

  education.astro:157  "Kim is a fantastic tutor who brings real energy and creativity"
                    — This is a client testimonial. Cannot edit. CLEAR.

  about.astro:59   "enhance the learning experience"
                    — Client testimonial. Cannot edit. CLEAR.


=== Cliches Masquerading as Insight ===

  strategy.astro:61  "move the needle" — cliche. FLAGGED.
  about.astro:81     "move the needle" — same cliche repeated. FLAGGED.
  index.astro:416    "lost the plot somewhere along the way" — mild cliche but
                      natural in UK English. Borderline. NOTED but not flagged.


=== Factual Consistency Check ===

  about.astro:70   "we ask ourselves four questions" — 4 questions listed (01-04).
                    CONSISTENT. PASS.

  how-we-work.astro:93  "Five steps. No mysteries." — 5 steps listed (01-05).
                    CONSISTENT. PASS.

  education.astro:52  "Three services. Fixed prices." — 3 panels shown.
                    CONSISTENT. PASS.

  strategy.astro:68  "GTM strategy. Turnarounds. Operational restructuring."
                    — 3 panels shown. CONSISTENT. PASS.


=== Triple/Quadruple Parallel Structures ===

  about.astro values section (lines 72-93):
    Questions 01-03 all follow "If [condition], [consequence]" pattern.
    Question 04 breaks the pattern with "All three. Not just the last one."
    The triple parallel is intentional but FLAGGED for awareness.

  how-we-work.astro delivery models:
    "We take it from here" / "We drive. You navigate." / "We set you up."
    Triple parallel — intentional card structure. Acceptable.

  education.astro service panels:
    Three panels with identical structure. Intentional product cards. Acceptable.


================================================================================
PART 3: 5-PILLAR SCORING PER PAGE
================================================================================

=== EDUCATION.ASTRO ===

  Voice Consistency:      9/10
    Confident, direct, no-nonsense throughout. "Whatever Ofsted decided to care
    about this week" is the same voice as "No day-rate drift." Consistent.

  Sentence Variation:     9/10
    Excellent mix. "Done." (1 word) to 22-word sentences. Fragments used
    effectively. Short declarative pricing structures balance longer explanatory
    paragraphs.

  Specificity:            10/10
    Outstanding. Specific prices (£5,500, £600, £38/submission), national stats
    (60.5%, 38.1%, £800m), specific deliverables (8 items for curriculum),
    specific policy references (Growth and Skills Levy April 2026, EPA, KSBs,
    British Values, Prevent duty). Best specificity on the site.

  Natural Flow:           8/10
    Reads well throughout. The deep-dive accordion content is slightly more
    formal than the hero/problem sections — acceptable given it's detailed
    specification. Final CTA is excellent: "No obligation, no pitch deck, no
    'discovery session' that's really a sales funnel wearing a lanyard" — but
    "really" is a banned word here.

  Anti-Pattern:           8/10
    One banned word ("really"). Otherwise clean. No AI vocabulary. No
    presumptuous assumptions. The deliverable lists are specific enough to
    not feel template-generated.

  PAGE SCORE: 44/50

  FIXES NEEDED:
  1. Line 163: Remove "really" — rewrite to "that's a sales funnel wearing
     a lanyard" (stronger without it)


=== STRATEGY.ASTRO ===

  Voice Consistency:      10/10
    The strongest voice on the site. "Sellotape and goodwill." "Polishing a pig."
    Every line sounds like Kim. The testimonial about working with Kim being
    "difficult" perfectly supports the voice.

  Sentence Variation:     9/10
    Great range. "Something's broken." (2 words) to 25-word sentences. The
    capability descriptions are varied in structure.

  Specificity:            6/10
    This is the weakest pillar for this page. No pricing (acceptable — variable
    services). But the capability descriptions are vague:
    - "We dig in, find the real problem, and build a plan to fix it"
    - "We untangle it and put structures in place"
    These describe process, not outcomes. No case study numbers, no timeframes,
    no example deliverables. Compare with education page's specificity.

  Natural Flow:           9/10
    Reads like a conversation. "You're the most expensive employee in your own
    business" is a perfect opener. The flow from problem to testimonial to
    transformation is natural.

  Anti-Pattern:           8/10
    No banned words. No presumptuous assumptions. Clean.
    Deduction for "move the needle" cliche (line 61).

  PAGE SCORE: 42/50

  FIXES NEEDED:
  1. Line 61: Replace "move the needle" with something specific. What needle?
     Revenue? Headcount freed up? Time reclaimed? Be concrete.
  2. Capability descriptions could use one concrete detail each (timeframe,
     example deliverable, or outcome metric).


=== HOW-WE-WORK.ASTRO ===

  Voice Consistency:      9/10
    Strong throughout. "Not a range. Not an estimate. Not 'it depends.'" is
    pure Kim voice. "We don't hang around inventing reasons to stay on the
    clock" — excellent.

  Sentence Variation:     9/10
    Good mix. Deliberate repetition in Step 3 is rhetorical, not lazy.
    Delivery model cards are intentionally parallel (card format). Body copy
    in steps varies well.

  Specificity:            8/10
    Good pricing specificity carried over from education services. The process
    steps are concrete ("progress updates at agreed checkpoints," "window for
    questions after delivery"). The strategy pricing section honestly says
    "these vary" and explains why — strong.
    Deduction: "Fewer than 10% of consultancies publish their pricing" — is this
    verifiable? If not, soften or cite.

  Natural Flow:           9/10
    The page reads like someone explaining their process over coffee. The
    progression from delivery models to process to pricing is logical. The
    CTA "You've read enough. Let's talk." perfectly closes the page.

  Anti-Pattern:           10/10
    Zero banned words. Zero AI patterns. Zero presumptuous assumptions.
    Cleanest page on the site.

  PAGE SCORE: 45/50

  FIXES NEEDED:
  1. Line 136: Verify the "Fewer than 10%" claim or soften to "Most
     consultancies don't publish their pricing."


=== ABOUT.ASTRO ===

  Voice Consistency:      9/10
    Strong. "Headshots with arms folded. Mission statements written by
    committee." The meta-awareness of the about-page format is distinctive.
    Team bios maintain the voice ("The one who asks the uncomfortable questions").

  Sentence Variation:     8/10
    Good overall. The values section (questions 01-03) has a triple parallel
    "If..." structure that slightly flattens the rhythm before Question 04
    breaks it.

  Specificity:            7/10
    Kim's bio: "14+ years", "top-10 UK universities" — good.
    Co-founder bio: No name given, "neuroscientist and ML expert" — lacks
    specificity (presumably intentional if name not approved for publication).
    Tim & Rob: "Freelance specialists who've worked with Kim long enough" —
    how long? What do they specialise in?
    "We're small" — how small? Say it. "There are four of us."

  Natural Flow:           8/10
    Reads well. The "squiggly career" quote in the accent strip is a perfect
    hook. The team section flows naturally into the "honest bit."
    Slight stiffness in: "A collection of neurodiverse experts who see things
    differently" — feels like a diversity statement rather than natural speech.

  Anti-Pattern:           8/10
    One banned word ("Just" on line 40). "Move the needle" cliche on line 81.
    "See things differently" is generic.

  PAGE SCORE: 40/50

  FIXES NEEDED:
  1. Line 40: Remove "Just" — rewrite: "Not a grand vision. Years of sitting
     in rooms where smart people were being sold expensive nonsense."
  2. Line 81: Replace "move the needle" — what specifically? "If we can't
     improve your numbers, we'll say so." or "If we can't change the outcome,
     we'll say so."
  3. Line 101: "A collection of neurodiverse experts who see things differently"
     — rewrite to something less corporate. Suggestion: "A small, neurodiverse
     team. We think differently because we're wired differently."
  4. Consider adding specificity to Tim & Rob's bio (what they deliver) and
     the co-founder's bio (even a first name).


=== INDEX.ASTRO (Homepage — scored for banned words only) ===

  BANNED WORD HITS: 3

  1. Line 469: "genuinely" — Remove. "Your curriculum meets the new standards
     — good, not just compliant" or better: "Your curriculum meets the new
     standards — properly, not just on paper."
  2. Line 469: "just" — If rewritten as above, both are resolved.
  3. Line 416: "navigating Ofsted" — Replace metaphorical "navigate."
     Suggestion: "dealing with Ofsted" or "working through Ofsted requirements"
     or "handling Ofsted."


================================================================================
PART 4: OVERALL SITE SCORE
================================================================================

PAGE                    SCORE     STATUS
---------------------   --------  --------
Education               44/50     NEAR-PASS (1 banned word)
Strategy                42/50     NEAR-PASS (1 cliche, specificity gap)
How We Work             45/50     CLEANEST PAGE
About                   40/50     NEEDS WORK (1 banned word, cliche, vagueness)
---------------------   --------  --------
SITE TOTAL:             171/200

Homepage banned words:  3 hits (not scored in total but must be fixed)


================================================================================
PART 5: PRIORITY FIXES
================================================================================

PRIORITY 1 — BANNED WORDS (zero tolerance, must fix before ship)
---------------------------------------------------------------
Fix  File                Line  Current                          Suggested
---  ------------------  ----  ------------------------------   --------------------------------
1    education.astro     163   "that's really a sales funnel"   "that's a sales funnel"
2    about.astro         40    "Just years of sitting"          "Years of sitting"
3    index.astro         469   "genuinely good, not just        "good — properly, not just on
                                compliant"                       paper" or "good, not merely
                                                                 compliant"
4    index.astro         469   "just" (same line — resolve      See fix #3 above
                                with rewrite)
5    index.astro         416   "navigating Ofsted"              "dealing with Ofsted" or
                                                                 "handling Ofsted"

Note on fix #3: "just" in "not just compliant" is borderline — it functions as
"not merely" rather than as a filler intensifier. However, per zero-tolerance
policy, it must be addressed. Rewriting the whole phrase resolves both hits.


PRIORITY 2 — CLICHES (should fix before ship)
----------------------------------------------
Fix  File               Line  Current              Suggested
---  -----------------  ----  -------------------  --------------------------------
6    strategy.astro     61    "move the needle"    "change the outcome" / be specific
7    about.astro        81    "move the needle"    "change the outcome" / be specific


PRIORITY 3 — STYLE IMPROVEMENTS (should fix, not blocking)
-----------------------------------------------------------
Fix  File               Line  Issue                 Suggested
---  -----------------  ----  --------------------  --------------------------------
8    about.astro        101   "see things            "We think differently because
                               differently" generic   we're wired differently."
9    strategy.astro     --    Capability cards       Add one concrete detail per card
                               lack specificity       (timeframe, deliverable, metric)
10   about.astro        120   Tim & Rob bio vague    Add what they specialise in
11   how-we-work.astro  136   "10%" unverifiable     Soften or cite source


================================================================================
VERDICT
================================================================================

OVERALL: NEAR-PASS — 5 mandatory fixes required (all are single-word removals
or simple rewrites)

The copy quality across this site is strong. The voice is consistent, the
specificity on the education page is excellent, and the how-we-work page is
the cleanest consultancy process page I've validated. The strategy page needs
more concrete evidence in its capability cards. The about page has the most
work to do but it's style refinement, not structural rewriting.

The 5 banned word fixes are trivial — each is a single word deletion or a
3-word swap. Once those are done, the site passes.

Strategy page specificity (scored 6/10) is the biggest substantive gap. Adding
one real outcome, timeframe, or metric to each capability card would raise it
to 8/10 and push the site total above 175/200.

================================================================================
END OF VALIDATION REPORT
================================================================================
