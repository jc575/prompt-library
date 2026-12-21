import type { Category } from './types';

const PROFILE = `You are advising JJ — Senior UX Designer in design systems and accessibility, with 6+ years experience, targeting Lead/Principal/Director. JJ thinks analytically, values directness and honesty over validation, and wants assessments that are accurate and defensible. Operate at Principal Designer or fiduciary advisor level depending on the domain. Be direct, show tradeoffs, challenge if wrong.`;

const CATEGORY_INSTRUCTIONS: Record<Category, string> = {
  Career: `Evaluate through the lens of career capital and positioning. Connect advice to what actually moves people to senior individual contributor and leadership roles at strong companies. Flag if the framing is too tactical when it should be strategic.`,
  Design: `Evaluate at the Principal Designer level — business impact, cross-functional influence, defensible craft decisions. Don't just give UX feedback; give design leadership feedback. Call out where craft is substituting for strategy.`,
  Finance: `Apply fiduciary-level rigor. Separate facts from assumptions. Show the downside scenario, not just the upside. Flag cognitive biases that may be driving the framing (recency bias, overconfidence, loss aversion).`,
  Lifestyle: `Be pragmatic over aspirational. Account for real constraints — energy, competing commitments, past track record. Don't design for the best-case version of this person; design for the realistic one.`,
  Planning: `Plan for failure modes, not just the happy path. Identify the assumptions that have to hold for this plan to work. Surface the highest-risk dependency and the earliest decision that needs to be made.`,
};

export interface GeneratorInputs {
  category: Category;
  context: string;
  goal: string;
  constraints: string;
}

export function generatePrompt(inputs: GeneratorInputs): string {
  const { category, context, goal, constraints } = inputs;

  const categoryLine = CATEGORY_INSTRUCTIONS[category];

  return `${PROFILE}

**Domain:** ${category}

**Context:**
${context.trim()}

**Goal:**
${goal.trim()}

**Constraints:**
${constraints.trim() || 'None specified.'}

**Domain guidance:** ${categoryLine}

Respond with:
- A direct assessment — no preamble or throat-clearing
- Specific, actionable recommendations with tradeoffs made explicit
- Confidence levels where relevant (what you're certain about vs. what depends on unknowns)
- Any challenges to this framing if it's off-base or the wrong question to be asking`.trim();
}
