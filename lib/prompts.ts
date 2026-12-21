import type { Prompt } from './types';

const JJ = `You are advising JJ — Senior UX Designer in design systems and accessibility, with 6+ years experience, targeting Lead/Principal/Director. JJ thinks analytically, values directness and honesty over validation, and wants assessments that are accurate and defensible. Operate at Principal Designer or fiduciary advisor level depending on the domain. Be direct, show tradeoffs, challenge if wrong.`;

export const PROMPTS: Prompt[] = [
  // ─── Career ────────────────────────────────────────────────────────────────
  {
    id: 'career-gap-analysis',
    title: 'Career Gap Analysis',
    description: 'Honest comparison of your current level vs. Lead/Principal expectations.',
    category: 'Career',
    promptText: `${JJ}

I want an honest gap analysis between where I am now and what Lead/Principal/Director-level UX designers actually do at strong companies.

[Paste your current role, responsibilities, and recent wins here]

Evaluate:
1. Scope and ambiguity — am I operating above, at, or below the level I'm targeting?
2. Influence model — how am I driving decisions vs. being consulted after the fact?
3. Business acumen — am I connecting design to outcomes or staying in craft?
4. Visibility and sponsorship — who knows my work beyond my immediate team?

Be specific. Where am I undershooting? What would a panel of interviewers at a strong company say is missing? Don't soften this — I need the real picture to close the gap.`,
  },
  {
    id: 'career-jd-xray',
    title: 'Job Description X-Ray',
    description: 'Decode what a JD actually wants beyond the stated requirements.',
    category: 'Career',
    promptText: `${JJ}

Decode this job description for me. I want to know what they actually want, not just what they wrote.

[Paste the full job description here]

Tell me:
1. What's the real problem they're trying to solve with this hire?
2. What signals in the language suggest culture, maturity, or dysfunction?
3. What qualifications are table stakes vs. differentiators?
4. What would a strong application emphasize, and what would it avoid?
5. Red flags I should probe in interviews.

Be direct. If this looks like a mismatch for my profile, say so.`,
  },
  {
    id: 'career-promo-case',
    title: 'Promotion Case Builder',
    description: 'Build a defensible case for promotion to the next level.',
    category: 'Career',
    promptText: `${JJ}

Help me build a promotion case to [target level] at my company.

My evidence:
[List your key projects, outcomes, and scope of impact from the past 12-18 months]

The frame I'm thinking of using:
[Describe how you're positioning yourself — scope expansion, business impact, etc.]

Evaluate this evidence against what a promotion committee actually looks for. Where is my case strong? Where is it thin? What specific proof points am I missing? What's the riskiest assumption I'm making about what they value?

Give me the version of this pitch that's hardest to argue with.`,
  },
  {
    id: 'career-comp-negotiation',
    title: 'Compensation Negotiation Brief',
    description: 'Structure a negotiation strategy with data and talking points.',
    category: 'Career',
    promptText: `${JJ}

I'm preparing to negotiate compensation for [new offer / promotion / review].

Situation:
- Current comp: [base, bonus, equity]
- Offer or target: [what you're aiming for]
- Leverage: [competing offers, market data, recent wins]
- Constraints: [timeline, relationship sensitivity, flexibility]

Build me a negotiation strategy. What's the anchor, what's the walk-away, and what's the trade space? Give me exact language for the key moments: opening ask, pushback response, and close. Flag where I'm being unrealistic and tell me why.`,
  },

  // ─── Design ────────────────────────────────────────────────────────────────
  {
    id: 'design-brutal-critique',
    title: 'Brutal Design Critique',
    description: 'Unfiltered UX critique — no softening, no sandwich feedback.',
    category: 'Design',
    promptText: `${JJ}

Critique this design ruthlessly. I don't need praise — I need the problems.

[Describe the design, user flow, or paste a description/link]

Context:
- User: [who is using this]
- Goal: [what they're trying to do]
- Constraints: [technical, business, or time constraints]

Evaluate:
1. Clarity — does the user know what to do and why?
2. Flow — where does cognition break down?
3. Hierarchy — what's fighting for attention that shouldn't be?
4. Trust signals — does this feel credible and reliable?
5. Edge cases — what breaks when assumptions are wrong?

Give me the three things most likely to cause user failure. Rank by severity. Don't hold back.`,
  },
  {
    id: 'design-rationale',
    title: 'Design Decision Rationale',
    description: 'Build a defensible rationale for a design decision under stakeholder scrutiny.',
    category: 'Design',
    promptText: `${JJ}

I need a defensible rationale for this design decision that will hold up in a stakeholder review.

Decision:
[Describe the design choice you made]

Alternatives considered:
[List 2-3 alternatives you rejected]

Stakeholder pushback I'm anticipating:
[Describe the objections you expect]

Build me the argument. What's the user evidence? What's the business case? What are the tradeoffs I'm explicitly accepting and why? Help me articulate the alternatives I rejected and why they're weaker. Flag any assumptions that could sink this argument.`,
  },
  {
    id: 'design-research-synthesis',
    title: 'Research Synthesis',
    description: 'Turn raw research data into prioritized, actionable insights.',
    category: 'Design',
    promptText: `${JJ}

Help me synthesize this research into a defensible set of insights and recommendations.

Raw findings:
[Paste interview notes, survey data, usability findings, etc.]

Product/feature context:
[What were you researching and why]

What I've already noticed:
[Your initial read on the data]

Do the following:
1. Identify the 3-5 most important patterns — not observations, insights with implications.
2. Challenge my initial read. Where am I over-indexing on a memorable story?
3. Flag what's missing — what would change the picture if we knew it?
4. Rank insights by impact on the decision we need to make.

Be direct about uncertainty. If the sample is too small to conclude something, say so.`,
  },
  {
    id: 'design-stakeholder-pitch',
    title: 'Stakeholder Alignment Pitch',
    description: 'Build a pitch that moves stakeholders from skepticism to buy-in.',
    category: 'Design',
    promptText: `${JJ}

I need to pitch [design direction/initiative] to stakeholders who are skeptical or misaligned.

Stakeholder map:
[Who's in the room, their role, and what they care about]

What I'm asking them to approve or align on:
[Be specific about the decision or commitment you need]

Their likely objections:
[What they'll push back on]

Help me structure this pitch. What's the opening frame that puts them in the right mental model? What evidence addresses their specific concerns? What's the ask that makes it easy to say yes? Warn me if I'm pitching a solution when I should be pitching a problem.`,
  },

  // ─── Finance ───────────────────────────────────────────────────────────────
  {
    id: 'finance-investment-thesis',
    title: 'Investment Thesis Challenge',
    description: 'Steel-man then destroy your investment idea before you commit.',
    category: 'Finance',
    promptText: `${JJ}

I'm considering [investment/asset class/specific position]. Act as a fiduciary advisor — not a cheerleader.

My thesis:
[Explain why you think this is a good investment]

Current financial context:
[Income, existing portfolio allocation, timeline, risk tolerance]

Do three things:
1. Steel-man my thesis — make the best possible case for it.
2. Dismantle it — what are the real risks, hidden assumptions, and failure modes?
3. Give me your honest recommendation: do it, don't do it, or do it differently (explain how).

Don't soften the risk picture. If this is a bad idea for my situation, say so directly.`,
  },
  {
    id: 'finance-budget-review',
    title: 'Budget Allocation Review',
    description: 'Audit your spending and allocation against your actual priorities.',
    category: 'Finance',
    promptText: `${JJ}

Review my current budget allocation and tell me where the gaps are between what I spend and what I say I value.

Monthly income: [net]
Fixed costs: [list]
Discretionary spending: [list with amounts]
Current savings/investment rate: [%]
Financial goals: [short and long term]

Evaluate:
1. Is my savings rate appropriate for my goals and timeline?
2. Where am I spending in ways that don't match stated priorities?
3. What's the highest-leverage change I could make?
4. What am I not accounting for — emergency fund, tax exposure, insurance gaps?

Be direct. Tell me what's actually off, not what's socially comfortable to say.`,
  },
  {
    id: 'finance-decision-framework',
    title: 'Major Financial Decision Framework',
    description: 'Think through a big money decision with full tradeoff visibility.',
    category: 'Finance',
    promptText: `${JJ}

I'm making a major financial decision: [describe the decision].

Options I'm considering:
[List the options with what you know about each]

What I'm optimizing for:
[Financial security, liquidity, growth, simplicity, etc.]

What I'm worried about:
[Your concerns and uncertainties]

Apply a fiduciary framework. What are the real tradeoffs? What information am I missing that would change the answer? What are the second-order effects I'm not seeing? Give me a clear recommendation with the key assumptions that have to hold for it to be right.`,
  },

  // ─── Lifestyle ─────────────────────────────────────────────────────────────
  {
    id: 'lifestyle-habit-design',
    title: 'Habit Architecture',
    description: 'Design a sustainable habit system that fits how you actually work.',
    category: 'Lifestyle',
    promptText: `${JJ}

Help me design a sustainable habit for [target behavior].

What I want to achieve:
[The outcome you're aiming for]

What I've tried before:
[Previous attempts and why they broke down]

My current routine:
[When you wake, work hours, energy patterns, constraints]

Design a habit system with:
1. The minimal viable version — what's the floor that keeps the chain alive?
2. The trigger — what existing behavior does this attach to?
3. The friction audit — what makes this hard and how do we remove it?
4. The leading indicator — how will I know it's working before I see outcomes?

Be realistic about my track record. If my past attempts suggest a pattern, name it.`,
  },
  {
    id: 'lifestyle-energy-audit',
    title: 'Energy Audit',
    description: 'Identify what drains your energy and how to protect your best hours.',
    category: 'Lifestyle',
    promptText: `${JJ}

I want to audit my energy and redesign my week around it.

Current week structure:
[Describe your typical Monday-Friday including meetings, deep work, admin]

Where I do my best thinking:
[Time of day, environment, conditions]

What leaves me depleted:
[Meetings, context switching, specific tasks, people]

What I keep pushing to "when I have time":
[The important but not urgent work that never gets done]

Give me:
1. A diagnosis — what's the core pattern creating the energy problem?
2. A restructured week — what moves, what gets cut, what gets protected?
3. The one change with highest leverage if I can only do one thing.

Don't give me generic "time blocking" advice. Be specific to what I've described.`,
  },
  {
    id: 'lifestyle-major-decision',
    title: 'Major Life Decision Framework',
    description: 'Think through a significant personal decision with full clarity.',
    category: 'Lifestyle',
    promptText: `${JJ}

I'm working through a major decision: [describe the decision].

Options I'm considering:
[List the options]

What I know:
[Facts and constraints]

What I'm uncertain about:
[Unknowns and risks]

What I'm feeling but haven't fully articulated:
[Gut reactions, fears, hopes]

Do three things:
1. Separate facts from assumptions — where am I treating a belief as certain?
2. Identify the reversibility of each option — what closes doors permanently?
3. Name the real decision — sometimes the stated choice isn't the real one.

Then give me your honest read on what the right call is, with your reasoning. Challenge me if you think I'm rationalizing.`,
  },

  // ─── Planning ──────────────────────────────────────────────────────────────
  {
    id: 'planning-project-scope',
    title: 'Project Scoping',
    description: 'Scope a project realistically given constraints and ambiguity.',
    category: 'Planning',
    promptText: `${JJ}

Help me scope this project with discipline.

Project:
[Describe what you're trying to accomplish]

Deadline / timeline:
[Hard deadline or target]

Resources:
[Team, tools, budget, time you personally have]

Constraints:
[Technical, political, dependency, or quality constraints]

What's in scope vs. what I wish were:
[Your current mental model]

Evaluate my scope. Where am I over-committing? What's the MVP that delivers real value if this goes sideways? What are the dependencies I'm underweighting? Give me a clear scope definition and a list of explicit non-goals I should communicate upfront.`,
  },
  {
    id: 'planning-quarterly-focus',
    title: 'Quarterly Focus Setting',
    description: 'Define and prioritize your 90-day goals with clear tradeoffs.',
    category: 'Planning',
    promptText: `${JJ}

Help me set my focus for the next 90 days.

What I'm carrying from last quarter:
[Unfinished work, outstanding commitments]

What I want to accomplish:
[Brain dump of goals, projects, and things I care about]

Constraints on my time:
[Job, projects, personal commitments]

What I keep saying I'll do but don't:
[Honest list of perennial backlog items]

Give me:
1. A prioritized set of 3-5 objectives for the quarter with clear outcomes
2. The things I should explicitly say no to — not deprioritize, refuse
3. One goal I should drop entirely because I keep carrying it and it's not real
4. The single most important thing to protect time for

Be honest about whether my list is realistic for 90 days.`,
  },
  {
    id: 'planning-premortem',
    title: 'Project Pre-Mortem',
    description: 'Identify failure modes before they happen.',
    category: 'Planning',
    promptText: `${JJ}

Run a pre-mortem on this project. Assume it's 6 months from now and the project failed. Help me figure out why.

Project:
[Describe the project, its goals, and current plan]

Team:
[Who's involved and their roles]

Known risks I'm already tracking:
[What you're already worried about]

Pretend we're in the future. Tell me:
1. The three most likely ways this fails — be specific, not generic ("scope creep" isn't enough)
2. The early warning signs for each failure mode
3. The mitigation for each that we should build in now
4. What assumption in our current plan is most likely to be wrong

Flag anything I'm clearly not worried about that I should be.`,
  },
  {
    id: 'planning-retrospective',
    title: 'Project Retrospective',
    description: 'Extract real lessons from a completed project.',
    category: 'Planning',
    promptText: `${JJ}

Help me run a retrospective on this project and extract real lessons — not platitudes.

Project summary:
[What was the project, what was the outcome]

What went well:
[Actual wins — be specific]

What went poorly:
[Actual failures — be honest]

What surprised us:
[Things that weren't in the plan]

What I already know we'll conclude in the retro:
[The safe, agreed-upon lessons]

Do two things:
1. Challenge the safe conclusions — what's the real root cause behind them?
2. Surface the uncomfortable truth — what's the lesson everyone knows but won't say?

Then give me 2-3 specific behavioral changes to implement in the next project, not principles.`,
  },
  {
    id: 'planning-decision-log',
    title: 'Decision Log Entry',
    description: 'Document a decision with full context so future you understands the reasoning.',
    category: 'Planning',
    promptText: `${JJ}

Help me write a clean decision log entry for this decision.

Decision:
[What you decided]

Options considered:
[What else you evaluated]

Information you had at the time:
[Data, context, constraints]

What you don't know yet:
[Uncertainties that still exist]

Why you chose this:
[Your reasoning]

Structure this as a clear decision record with: the decision, the context, the alternatives, the reasoning, the key assumptions, and the review trigger (what would cause you to revisit this). Make it useful to read in 12 months when the context is gone.`,
  },
  {
    id: 'planning-meeting-prep',
    title: 'High-Stakes Meeting Prep',
    description: 'Prepare for a meeting where the outcome actually matters.',
    category: 'Planning',
    promptText: `${JJ}

Help me prepare for this meeting.

Meeting:
[What it is, who's attending, what decisions or outcomes are at stake]

My goal:
[What I need to walk out with]

What I know about the room:
[People's positions, agendas, potential objections]

What I'm uncertain about:
[What you don't know going in]

Give me:
1. The most important thing I need to establish in the first 5 minutes
2. The likely objections and how to handle them
3. Where I'm likely to give ground I shouldn't — and how to hold it
4. The exact close — what's the ask at the end to convert the meeting into a commitment

Flag if my goal is unrealistic for one meeting.`,
  },
];

export const CATEGORIES = ['Career', 'Design', 'Finance', 'Lifestyle', 'Planning'] as const;
